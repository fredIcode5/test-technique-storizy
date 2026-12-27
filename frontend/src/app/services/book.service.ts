import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthorBookRequest } from '../models/author-book-request';
import { Book } from '../models/book';

@Injectable({ providedIn: 'root' })
export class BookService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8081';

  getAllBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl + '/books');
  }

  getBookById(id: string): Observable<Book> {
    return this.http.get<Book>(this.apiUrl + '/book/' + encodeURIComponent(id));
  }

  getLatestBook(): Observable<Book> {
    return this.http.get<Book>(this.apiUrl + '/book/latest');
  }

  saveBooks(books: Book[]): Observable<Book[]> {
    return this.http.put<Book[]>(this.apiUrl + '/books', books);
  }

  getBooksByAuthor(request: AuthorBookRequest): Observable<Book[]> {
    return this.http.post<Book[]>(this.apiUrl + '/books/authors', request);
  }

  deleteBooksByAuthor(author: string): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/book/' + encodeURIComponent(author));
  }

  // Cet endpoint n'existe pas : il sert à montrer la gestion de l'erreur 404
  callUnknownEndpoint(): Observable<void> {
    return this.http.get<void>(this.apiUrl + '/endpoint-inexistant');
  }
}
