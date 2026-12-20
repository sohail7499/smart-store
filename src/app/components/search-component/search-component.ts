import { Component, Output, EventEmitter, signal, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-search-component',
  styleUrl: './search-component.css',
  templateUrl: './search-component.html',
})
export class SearchComponent {
  inputValue = signal('');
  @Input()  inputClass = '';
  @Output() searchEvent = new EventEmitter<string>();

  sendData() {
    this.searchEvent.emit(this.inputValue());
  }
}
