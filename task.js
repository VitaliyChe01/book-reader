class BookReader {
  constructor() {
    this.book = document.getElementById('book');
    this.fontControls = document.querySelectorAll('.book__control_font-size .font-size');
    
    this.initFontControls();
  }
  
  initFontControls() {
    this.fontControls.forEach(control => {
      control.addEventListener('click', (event) => {
        event.preventDefault(); 
        
        this.fontControls.forEach(c => c.classList.remove('font-size_active'));
        
        control.classList.add('font-size_active');
        
        const size = control.dataset.size;
        
        this.book.classList.remove('book_fs-big', 'book_fs-small');
        
        if (size === 'small') {
          this.book.classList.add('book_fs-small');
        } else if (size === 'big') {
          this.book.classList.add('book_fs-big');
        }
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new BookReader();
});