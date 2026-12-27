package com.storyzy.library.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.storyzy.library.dto.AuthorBookRequest;
import com.storyzy.library.model.Book;
import com.storyzy.library.service.BookService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

@RestController
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    // Endpoint ajoute pour remplir le tableau et le graphique (voir README)
    @GetMapping("/books")
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }

    @GetMapping("/book/{id}")
    public Book getBookById(@PathVariable String id) {
        return bookService.getBookById(id);
    }

    @GetMapping("/book/latest")
    public Book getLatestBook() {
        return bookService.getLatestBook();
    }

    @PutMapping("/books")
    public List<Book> saveBooks(@RequestBody List<@NotNull @Valid Book> books) {
        return bookService.saveBooks(books);
    }

    @PostMapping("/books/authors")
    public List<Book> getBooksByAuthor(@Valid @RequestBody AuthorBookRequest request) {
        return bookService.getBooksByAuthor(request);
    }

    @DeleteMapping("/book/{author}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBooksByAuthor(@PathVariable String author) {
        bookService.deleteBooksByAuthor(author);
    }
}
