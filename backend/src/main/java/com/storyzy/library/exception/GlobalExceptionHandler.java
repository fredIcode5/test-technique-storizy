package com.storyzy.library.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.HandlerMethodValidationException;

import com.storyzy.library.dto.ErrorResponse;

// Transforme les exceptions Java en reponses JSON
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BookNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErrorResponse handleNotFound(BookNotFoundException exception) {
        return new ErrorResponse(404, exception.getMessage());
    }

    // La 1ere exception concerne un objet (AuthorBookRequest), la 2e une liste (List<Book>)
    @ExceptionHandler({ MethodArgumentNotValidException.class, HandlerMethodValidationException.class })
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErrorResponse handleInvalidData(Exception exception) {
        return new ErrorResponse(400, "Données invalides : un champ obligatoire est vide");
    }
}
