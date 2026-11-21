const http = require('http');
let Books = [
    {
        id: 1,
        bookName: "Wings of fire",
        authorName: "A.P.J.Abdul Kalam",
        publishedYear: 1999
    },
    {
        id: 2,
        bookName: "The Diary of a Young Girl",
        authorName: "Anne Frank",
        publishedYear: 1947
    },
    {
        id: 3,
        bookName: "Atomic Habits",
        authorName: "James Clear",
        publishedYear: 2018
    },
    {
        id: 4,
        bookName: "The Alchemist",
        authorName: "Paulo Coelho",
        publishedYear: 1988
    },
];

const server = http.createServer((req, res) => {
    res.setHeader("Content-type", "application/json");
    //Get method
    if (req.url === '/getBooks' && req.method === "GET") {
        res.statusCode = 200;
        res.end(JSON.stringify({
            message: "Books fetched Successfully",
            books: Books
        }))
    }
    // Get-by id
    else if (req.url.startsWith('/getBooks') && req.method === "GET") {
        const id = parseInt(req.url.split('/')[2]);
        const book = Books.find((book) => book.id === id);
        if (!book) {
            res.statusCode = 404;
            res.end(JSON.stringify({
                message: "Book not found"
            }));
            return;
        }
        res.statusCode = 200;
        res.end(JSON.stringify({
            message: "Book found successfully",
            book: book
        }));
    }
    //post
    else if (req.url === '/addBooks' && req.method === "POST") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk.toString();
        });
        req.on("end", () => {
            const newBooks = JSON.parse(body);
            const book = {
                id: Books.length + 1,
                bookName: newBooks.bookName,
                authorName: newBooks.authorName,
                publishedYear: newBooks.publishedYear,
            };
            Books.push(book);
            res.statusCode = 201;
            res.end(JSON.stringify({
                message: "Book added Successfully",
                book: book,
            }))
        });
    }

    //update books=PUT
    else if (req.url.startsWith('/updateBook') && req.method === "PUT") {
        const id = parseInt(req.url.split('/')[2]);
        let body = "";
        req.on("data", (chunk) => {
            body += chunk.toString();
        });
        req.on("end", () => {
            const updatedData = JSON.parse(body);
            const bookIndex = Books.findIndex((book) => book.id === id);
            if (bookIndex === -1) {
                res.statusCode = 404;
                res.end(JSON.stringify({
                    message: "book not found"
                }));
                return;
            }
            Books[bookIndex].bookName = updatedData.bookName;
            Books[bookIndex].authorName = updatedData.authorName;
            Books[bookIndex].publishedYear = updatedData.publishedYear;
            res.statusCode = 200;
            res.end(JSON.stringify({
                message: "Books update successfully",
                book: Books[bookIndex]
            }));
        })
    }
    //delete books =DELETE
    else if (req.url.startsWith('/deleteBook/') && req.method === "DELETE") {
        const id = parseInt(req.url.split('/')[2]);
        const bookIndex = Books.findIndex((bk) => bk.id === id);
        if (bookIndex === -1) {
            res.statusCode = 404;
            res.end(JSON.stringify({
                message: "book not found"
            }));
            return;
        }
        const deleteBook = Books.splice(bookIndex, 1);
        res.statusCode = 200;
        res.end(JSON.stringify({
            message: "book data deleted successfully",
            book: deleteBook[0],
        }))
    }


});

server.listen(3000, () => {
    console.log("server running at http://localhost:3000");
});