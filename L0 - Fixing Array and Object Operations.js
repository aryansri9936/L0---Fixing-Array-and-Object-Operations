const library = {
  books: [
    { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 }
  ],

  addBook(book) {
    if (!book.title || !book.author || !book.year) {
      console.log("❌ Book information is incomplete");
      return;
    }
    this.books.push(book);
    console.log(`✅ Book '${book.title}' added successfully.`);
  },

  findBookByTitle(title) {
    const book = this.books.find(b => b.title === title);
    if (book) {
      console.log("📖 Found book:", book);
      return book;
    } else {
      console.log("❌ Book not found.");
      return null;
    }
  },

  removeBook(title) {
    const index = this.books.findIndex(b => b.title === title);
    if (index !== -1) {
      const removed = this.books.splice(index, 1);
      console.log(`🗑️ Removed book: '${removed[0].title}'`);
    } else {
      console.log("❌ Book not found, cannot remove.");
    }
  }
};

library.addBook({ title: "1984", author: "George Orwell", year: 1949 });
library.addBook({ author: "Unknown Author", year: 2025 }); // Invalid, missing title

library.findBookByTitle("The Hobbit");
library.findBookByTitle("Unknown Book");

library.removeBook("1984");
library.removeBook("Unknown Book");

console.log("📚 Current Library:", library.books);
