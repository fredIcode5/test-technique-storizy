import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  afterRenderEffect,
  input,
  viewChild,
} from '@angular/core';
import * as am5 from '@amcharts/amcharts5';
import * as am5xy from '@amcharts/amcharts5/xy';
import { Book } from '../../models/book';

interface AuthorCount {
  author: string;
  count: number;
}

@Component({
  selector: 'app-book-chart',
  templateUrl: './book-chart.html',
  styleUrl: './book-chart.css',
})
export class BookChart implements AfterViewInit, OnDestroy {
  books = input.required<Book[]>();
  chartDiv = viewChild.required<ElementRef<HTMLDivElement>>('chartDiv');

  private root!: am5.Root;
  private xAxis!: am5xy.CategoryAxis<am5xy.AxisRenderer>;
  private series!: am5xy.ColumnSeries;

  constructor() {
    // Quand les livres changent, on met à jour les colonnes (après l'affichage du HTML)
    afterRenderEffect(() => {
      const data = this.countBooksByAuthor(this.books());
      this.xAxis.data.setAll(data);
      this.series.data.setAll(data);
    });
  }

  ngAfterViewInit() {
    this.createChart();
  }

  // Libère la mémoire utilisée par amCharts
  ngOnDestroy() {
    this.root.dispose();
  }

  private countBooksByAuthor(books: Book[]): AuthorCount[] {
    const result: AuthorCount[] = [];
    for (const book of books) {
      for (const author of book.authors) {
        const existing = result.find((item) => item.author === author);
        if (existing) {
          existing.count++;
        } else {
          result.push({ author: author, count: 1 });
        }
      }
    }
    return result;
  }

  private createChart() {
    this.root = am5.Root.new(this.chartDiv().nativeElement);

    // Pas d'option de zoom ni de déplacement : la vue reste fixe
    const chart = this.root.container.children.push(am5xy.XYChart.new(this.root, {}));

    // Axe X : les auteurs
    const xRenderer = am5xy.AxisRendererX.new(this.root, { minGridDistance: 30 });
    xRenderer.labels.template.setAll({ oversizedBehavior: 'truncate', maxWidth: 120 });
    this.xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(this.root, { categoryField: 'author', renderer: xRenderer }),
    );

    // Axe Y : le nombre de livres (commence à 0, sans décimales)
    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(this.root, {
        min: 0,
        maxPrecision: 0,
        renderer: am5xy.AxisRendererY.new(this.root, {}),
      }),
    );

    // Les colonnes
    this.series = chart.series.push(
      am5xy.ColumnSeries.new(this.root, {
        xAxis: this.xAxis,
        yAxis: yAxis,
        categoryXField: 'author',
        valueYField: 'count',
      }),
    );

    // Colonnes vertes, avec une info-bulle au survol
    this.series.columns.template.setAll({
      fill: am5.color('#198754'),
      stroke: am5.color('#198754'),
      tooltipText: '{categoryX} : {valueY} livre(s)',
    });
  }
}
