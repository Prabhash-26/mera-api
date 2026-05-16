class Book {
  constructor(id, title, author, genre, totalCopies) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.totalCopies = totalCopies;
    this.availableCopies = totalCopies;
    this.borrowCount = 0;
  }
}

module.exports = Book;
