package com.storyzy.library.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.storyzy.library.model.Book;

// Spring cree les requetes MongoDB a partir du nom des methodes
public interface BookRepository extends MongoRepository<Book, String> {

    // Trie par date puis par id, et prend le premier (l'id departage deux dates egales)
    Optional<Book> findFirstByOrderByAddedDateDescIdDesc();

    List<Book> findByAuthorsAndAddedDateGreaterThanEqual(String author, LocalDateTime date);

    // Renvoie le nombre de livres supprimes
    long deleteByAuthors(String author);
}
