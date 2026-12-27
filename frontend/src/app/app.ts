import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { BookChart } from './components/book-chart/book-chart';
import { BookForm } from './components/book-form/book-form';
import { BookSearch } from './components/book-search/book-search';
import { BookTable } from './components/book-table/book-table';
import { AuthorBookRequest } from './models/author-book-request';
import { Book } from './models/book';
import { BookService } from './services/book.service';

// Un livre vide, pour le formulaire d'ajout
const EMPTY_BOOK: Book = { id: null, title: '', authors: [], addedDate: null };

@Component({
  selector: 'app-root',
  imports: [BookTable, BookChart, BookForm, BookSearch],
  templateUrl: './app.html',
})
export class App implements OnInit {
  private bookService = inject(BookService);

  allBooks = signal<Book[]>([]); // tous les livres, pour le graphique
  displayedBooks = signal<Book[]>([]); // les livres affichés dans le tableau
  currentBook = signal<Book>(EMPTY_BOOK); // le livre du formulaire
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit() {
    this.loadAllBooks();
  }

  loadAllBooks() {
    this.clearMessages();
    this.bookService.getAllBooks().subscribe({
      next: (books) => {
        this.allBooks.set(books);
        this.displayedBooks.set(books);
      },
      error: (error) => this.showError(error),
    });
  }

  searchById(id: string) {
    this.clearMessages();
    this.bookService.getBookById(id).subscribe({
      next: (book) => this.displayedBooks.set([book]),
      error: (error) => this.showError(error),
    });
  }

  searchLatest() {
    this.clearMessages();
    this.bookService.getLatestBook().subscribe({
      next: (book) => this.displayedBooks.set([book]),
      error: (error) => this.showError(error),
    });
  }

  searchByAuthor(request: AuthorBookRequest) {
    this.clearMessages();
    this.bookService.getBooksByAuthor(request).subscribe({
      next: (books) => this.displayedBooks.set(books),
      error: (error) => this.showError(error),
    });
  }

  saveBook(book: Book) {
    this.clearMessages();
    // L'API attend une liste, donc on met le livre dans un tableau
    this.bookService.saveBooks([book]).subscribe({
      next: () => {
        this.resetForm();
        this.loadAllBooks();
        this.successMessage.set('Livre enregistré');
      },
      error: (error) => this.showError(error),
    });
  }

  deleteByAuthor(author: string) {
    this.clearMessages();
    if (!confirm('Supprimer tous les livres de ' + author + ' ?')) {
      return;
    }
    this.bookService.deleteBooksByAuthor(author).subscribe({
      next: () => {
        this.resetForm();
        this.loadAllBooks();
        this.successMessage.set('Livres de ' + author + ' supprimés');
      },
      error: (error) => this.showError(error),
    });
  }

  testError404() {
    this.clearMessages();
    this.bookService.callUnknownEndpoint().subscribe({
      error: (error) => this.showError(error),
    });
  }

  editBook(book: Book) {
    this.currentBook.set(book);
  }

  resetForm() {
    // { ...x } crée une copie : le signal change, donc le formulaire se vide
    this.currentBook.set({ ...EMPTY_BOOK });
  }

  private clearMessages() {
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  private showError(error: HttpErrorResponse) {
    if (error.status === 0) {
      this.errorMessage.set('Le serveur ne répond pas');
    } else if (error.error?.message) {
      // Message envoyé par notre backend
      this.errorMessage.set('Erreur ' + error.status + ' : ' + error.error.message);
    } else if (error.status === 404) {
      this.errorMessage.set("Erreur 404 : cette adresse n'existe pas");
    } else {
      this.errorMessage.set('Erreur ' + error.status);
    }
  }
}
