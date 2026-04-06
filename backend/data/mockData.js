const mockBooks = [
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Technology",
        downloads: 500,
        cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
        pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
    {
        title: "Dune",
        author: "Frank Herbert",
        category: "Sci-Fi",
        downloads: 850,
        cover: "https://images.unsplash.com/photo-1618335805404-5853549646b5?auto=format&fit=crop&q=80&w=800",
        pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
    {
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        category: "Non-Fiction",
        downloads: 1200,
        cover: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=800",
        pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
    {
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt, David Thomas",
        category: "Technology",
        downloads: 920,
        cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
        pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "Classic",
        downloads: 1530,
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
        pdfUrl: "https://www.planetebook.com/free-ebooks/to-kill-a-mockingbird.pdf",
    }
];

const mockUsers = [
    { name: "John Doe", email: "john@example.com", password: "12345", role: "user" },
    { name: "Jane Smith", email: "jane@example.com", password: "12345", role: "admin" },
    { name: "Alice Johnson", email: "alice@example.com", password: "12345", role: "user" },
];

export { mockBooks, mockUsers };
