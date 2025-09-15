import * as XLSX from 'xlsx';
import jspreadsheet from 'jspreadsheet-ce';
import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-planilha',
  standalone: true,
  imports: [],
  templateUrl: './planilha.component.html',
  styleUrl: './planilha.component.scss'
})
export class PlanilhaComponent implements AfterViewInit {

  @ViewChild('spreadsheet') spreadsheetRef!: ElementRef;

  ngAfterViewInit() {
    const data = [
      ['Yes', '#ff0000'],
      ['No', '#00ff00']
    ];

    // jspreadsheet(this.spreadsheetRef.nativeElement, {
    //   data: data,
    //   columns: [
    //     { type: 'dropdown', width: 100, source: ['Yes', 'No'] },
    //     { type: 'color', width: 100, render: 'square' }
    //   ]
    // });
  }



  lerPlanilha(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });

      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: '', raw: false});

      console.log('JSON gerado a aprtir da planilha', jsonData);
    }
    reader.readAsArrayBuffer(file)
  }
}
