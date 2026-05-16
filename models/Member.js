class Member {
  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.borrowedBooks = [];
  }
}

module.exports = Member;