package com.storyzy.library.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.storyzy.library.dto.AuthorBookRequest;
import com.storyzy.library.exception.BookNotFoundException;
import com.storyzy.library.model.Book;
import com.storyzy.library.repository.BookRepository;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    public Book getBookById(String id) {
        Optional<Book> book = bookRepository.findById(id);
        if (book.isEmpty()) {
            throw new BookNotFoundException("Aucun livre avec l'id " + id);
        }
        return book.get();
    }

    public Book getLatestBook() {
        Optional<Book> book = bookRepository.findFirstByOrderByAddedDateDescIdDesc();
        if (book.isEmpty()) {
            throw new BookNotFoundException("La bibliothèque est vide");
        }
        return book.get();
    }

    public List<Book> saveBooks(List<Book> books) {
        List<Book> savedBooks = new ArrayList<>();
        for (Book book : books) {
            savedBooks.add(saveBook(book));
        }
        return savedBooks;
    }

    private Book saveBook(Book book) {
        // Par defaut on considere que c'est un nouveau livre
        book.setAddedDate(LocalDateTime.now());

        if (book.getId() != null) {
            Optional<Book> existingBook = bookRepository.findById(book.getId());
            if (existingBook.isPresent()) {
                // Le livre existe deja : on garde sa date d'ajout
                book.setAddedDate(existingBook.get().getAddedDate());
            }
        }

        // save() ajoute le livre, ou le remplace si l'id existe deja
        return bookRepository.save(book);
    }

    public List<Book> getBooksByAuthor(AuthorBookRequest request) {
        // On part du debut de la journee pour inclure la date donnee
        LocalDateTime startDate = request.getDate().atStartOfDay();
        return bookRepository.findByAuthorsAndAddedDateGreaterThanEqual(request.getAuthor(), startDate);
    }

    public void deleteBooksByAuthor(String author) {
        long deletedBooks = bookRepository.deleteByAuthors(author);
        if (deletedBooks == 0) {
            throw new BookNotFoundException("Aucun livre de l'auteur " + author);
        }
    }
}
