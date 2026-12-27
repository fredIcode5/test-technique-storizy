import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, effect, input, output, viewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-table',
  imports: [DatePipe, MatTableModule, MatPaginatorModule, MatSortModule],
  templateUrl: './book-table.html',
})
export class BookTable implements AfterViewInit {
  books = input.required<Book[]>();
  edit = output<Book>();

  paginator = viewChild.required(MatPaginator);
  sort = viewChild.required(MatSort);

  columns = ['id', 'title', 'authors', 'addedDate', 'actions'];
  dataSource = new MatTableDataSource<Book>();

  constructor() {
    // Quand la liste des livres change, on met à jour le tableau
    effect(() => {
      this.dataSource.data = this.books();
    });

    // Valeur utilisée pour le tri (titre en minuscules pour ignorer la casse)
    this.dataSource.sortingDataAccessor = (book, column) => {
      if (column === 'title') {
        return book.title.toLowerCase();
      }
      return book.addedDate ?? '';
    };
  }

  // Le paginator et le tri existent seulement une fois le HTML affiché
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator();
    this.dataSource.sort = this.sort();
  }
}
