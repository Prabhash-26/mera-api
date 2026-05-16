const Book = require('./Book');
const Member = require('./Member');

class Library {
  constructor() {
    this.books = [];
    this.members = [];
    this.nextBookId = 1;
    this.nextMemberId = 1;
  }

  addBook(title, author, genre, totalCopies) {
    const book = new Book(this.nextBookId++, title, author, genre, totalCopies);
    this.books.push(book);
    return book;
  }

  getAllBooks() {
    return this.books;
  }

  addMember(name, email) {
    const member = new Member(this.nextMemberId++, name, email);
    this.members.push(member);
    return member;
  }

  findBookById(id) {
    return this.books.find(b => b.id === parseInt(id));
  }

  findMemberById(id) {
    return this.members.find(m => m.id === parseInt(id));
  }

  borrowBook(memberId, bookId) {
    const member = this.findMemberById(memberId);
    const book = this.findBookById(bookId);

    if (!member) return { error: 'Member not found', status: 404 };
    if (!book) return { error: 'Book not found', status: 404 };
    if (member.borrowedBooks.length >= 3) return { error: 'Borrow limit reached (max 3)', status: 400 };
    if (book.availableCopies <= 0) return { error: 'No copies available', status: 400 };
    if (member.borrowedBooks.includes(book.id)) return { error: 'Already borrowed this book', status: 400 };

    book.availableCopies--;
    book.borrowCount++;
    member.borrowedBooks.push(book.id);
    return { success: true, member, book };
  }

  returnBook(memberId, bookId) {
    const member = this.findMemberById(memberId);
    const book = this.findBookById(bookId);

    if (!member) return { error: 'Member not found', status: 404 };
    if (!book) return { error: 'Book not found', status: 404 };
    if (!member.borrowedBooks.includes(book.id)) return { error: 'This book was not borrowed by member', status: 400 };

    book.availableCopies++;
    member.borrowedBooks = member.borrowedBooks.filter(id => id !== book.id);
    return { success: true, member, book };
  }

  getMemberBooks(memberId) {
    const member = this.findMemberById(memberId);
    if (!member) return { error: 'Member not found', status: 404 };

    const books = member.borrowedBooks.map(id => this.findBookById(id));
    return { success: true, books };
  }

  getRecommendations(memberId) {
    const member = this.findMemberById(memberId);
    if (!member) return { error: 'Member not found', status: 404 };

    const recommendations = this.books
      .filter(b => !member.borrowedBooks.includes(b.id))
      .sort((a, b) => b.borrowCount - a.borrowCount)
      .slice(0, 3);

    return { success: true, recommendations };
  }
}

module.exports = new Library();