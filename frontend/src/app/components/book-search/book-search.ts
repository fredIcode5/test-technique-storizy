import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthorBookRequest } from '../../models/author-book-request';

@Component({
  selector: 'app-book-search',
  imports: [FormsModule],
  templateUrl: './book-search.html',
})
export class BookSearch {
  all = output<void>();
  latest = output<void>();
  byId = output<string>();
  byAuthor = output<AuthorBookRequest>();
  deleteAuthor = output<string>();
  testError = output<void>();

  id = signal('');
  author = signal('');
  date = signal('');

  searchByAuthor() {
    this.byAuthor.emit({ author: this.author().trim(), date: this.date() });
  }
}
