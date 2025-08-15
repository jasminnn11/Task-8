// Blog Post Data
const blogPosts = [
    {
        title: "Post Title 1",
        description: "This is a short description of the blog post. It should be catchy to make people want to read more.",
        image: "https://via.placeholder.com/350x200"
    },
    {
        title: "Post Title 2",
        description: "This is another engaging blog post description that draws readers in with an interesting snippet.",
        image: "https://via.placeholder.com/350x200"
    },
    {
        title: "Post Title 3",
        description: "A brief but compelling description here can make a big difference in attracting readers.",
        image: "https://via.placeholder.com/350x200"
    }
];

// Render Blog Posts
const blogContainer = document.getElementById("blog-container");
blogPosts.forEach(post => {
    blogContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card h-100 shadow-sm">
                <img src="${post.image}" class="card-img-top" alt="${post.title}">
                <div class="card-body">
                    <h5 class="card-title">${post.title}</h5>
                    <p class="card-text">${post.description}</p>
                    <a href="#" class="btn btn-primary">Read More</a>
                </div>
            </div>
        </div>
    `;
});
