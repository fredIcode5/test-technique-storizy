import { Component, effect, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-form',
  imports: [FormsModule],
  templateUrl: './book-form.html',
})
export class BookForm {
  book = input.required<Book>();
  save = output<Book>();
  cancel = output<void>();

  title = signal('');
  authors = signal(''); // les auteurs séparés par des virgules

  constructor() {
    // Quand le livre change, on remplit le formulaire avec ses valeurs
    effect(() => {
      this.title.set(this.book().title);
      this.authors.set(this.book().authors.join(', '));
    });
  }

  // "Victor Hugo, Jules Verne" devient ["Victor Hugo", "Jules Verne"]
  getAuthorList(): string[] {
    return this.authors()
      .split(',')
      .map((author) => author.trim())
      .filter((author) => author !== '');
  }

  isValid(): boolean {
    return this.title().trim() !== '' && this.getAuthorList().length > 0;
  }

  submit() {
    this.save.emit({
      id: this.book().id,
      title: this.title().trim(),
      authors: this.getAuthorList(),
      addedDate: this.book().addedDate,
    });
  }
}
