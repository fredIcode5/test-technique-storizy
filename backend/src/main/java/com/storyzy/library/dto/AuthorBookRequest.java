package com.storyzy.library.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

// Le JSON recu par POST /books/authors
public class AuthorBookRequest {

    @NotBlank
    private String author;

    // Format attendu : "2026-12-25"
    @NotNull
    private LocalDate date;

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }
}
