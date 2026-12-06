// Blog data structure
// Each blog contains metadata and content sections
// Content sections can be: heading, text, image, or code

export const blogs = [
  {
    id: 1,
    slug: "how-to-stay-consistent",
    title: "How to stay consistent?",
    excerpt: "My journey with consistency, lessons learned, and what truly worked for me.",
    date: "2025-12-30",
    tags: ["Intellectual", "Personal Growth"],
    thumbnail:
      "https://imgs.search.brave.com/g9Da2YvI0uvuVtSz7kGk5R5jR3OUzS-y2R7eyfFxl6s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTE4/MTk2NTc5L3Bob3Rv/L2NoYWxrLWRyYXdp/bmctb2YtYS1wb3Np/dGl2ZS1ncm93dGgt/c2FsZXMtZ3JhcGgt/d2l0aC1hcnJvdy5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/Yk9LTjJhZGJIZzhO/bWhpTDVMMHhlQTRx/cDdOLTAwb3o2bVkt/aElmNi1GWT0",
    content: [
      {
        type: "text",
        text: "Before going into this blog, let me introduce myself."
      },
      {
        type: "text",
        text: "I’m Haseeth, a computer science student passionate about tech, and this is my first blog."
      },
      {
        type: "text",
        text: "I wanted to write about something I truly understand — not theory, not motivation quotes, but something I’ve struggled with and learned the hard way: consistency."
      },
      {
        type: "text",
        text: "To give you a little context, I am doing a 365daysofcode challenge on X where I post my learnings daily for a year. By the time this blog goes online, it would be the 332nd day of my challenge."
      },
      {
        type: "heading",
        level: 2,
        text: "Here is all I did this year"
      },
      {
        type: "list",
        items: [
          "**Knight on LeetCode, solved 750+ problems**",
          "**3⭐ on CodeChef**",
          "**Cracked an internship**",
          "**Built multiple projects**",
          "**Participated in multiple hackathons**",
          "**Continuously learning new tech**"
        ]
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1767086226/Screenshot_2025-12-30_083930_jeqot7.png"
      },
      {
        type: "text",
        text: "I believe I’m at least somewhat qualified to share what worked for me."
      },
      {
        type: "heading",
        level: 2,
        text: "Do What You Love"
      },
      {
        type: "text",
        text: "I won't say you can't do something for years without loving it, but doing something that you love is way easier."
      },
      {
        type: "quote",
        text: "**The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.** — Steve Jobs"
      },
      {
        type: "text",
        text: "I'm assuming most of those who read this are young people, so if you haven't found something you truly love, keep searching."
      },
      {
        type: "heading",
        level: 2,
        text: "Find Your Reason"
      },
      {
        type: "text",
        text: "Find your reason. Everybody has their own."
      },
      {
        type: "text",
        text: "I come from a lower-middle-class family. I understand the value of money, and I know I can be the one to change my family’s fate. The stronger your reason, the higher the chance you’ll sustain consistency."
      },
      {
        type: "heading",
        level: 2,
        text: "Start Small"
      },
      {
        type: "text",
        text: "You don't need to do everything at once. Always start small. Don't let yourself burn out."
      },
      {
        type: "text",
        text: "Maybe you can start by solving 1-2 problems a day. Maybe within a week or a month, you start solving 3-4 problems. If you feel like you are doing too much and you might burn out, reduce the work, go back to solving 1-2 problems again, and gradually increase."
      },
      {
        type: "text",
        text: "See the bigger picture. You can always solve more problems later as long as you don't burnout today."
      },
      {
        type: "heading",
        level: 2,
        text: "Find Inspiration"
      },
      {
        type: "text",
        text: "I watch a lot of sports. I idolized Virat Kohli. I take my inspiration from him. You might be into football, f1 or any other sport or niche. You'll always have people who defeated the odds and made their way. Try to find inspiration from them. If they can do it, why can't you?"
      },
      {
        type: "text",
        text: "Inspiration can strike from anywhere. Early in my challenge, I used to watch solutions from Striver. Most of his videos were recorded after 12am. He used to work fulltime at Google, came home, prepare himself, recorded at night. He used to be constantly coughing and suffering from pain, yet he didn't stop. Why would a guy working at Google, earning 6-7 figures, do such stuff? So, try to take inspiration from people."
      },
      {
        type: "heading",
        level: 2,
        text: "Accountability"
      },
      {
        type: "text",
        text: "You used to do homework in school, not because you liked it, but because if you didn't, you would be held accountable by the teacher. This might be a lame example that I took, but it's real."
      },
      {
        type: "text",
        text: "This is where X came into the picture for me. This is why I started 365daysofcode because I wanted to be accountable. I can't break my streak; if I broke it, then people will ask why I broke it. Though they might not care, I would still feel bad about it. This feeling or fear will help you stay consistent."
      },
      {
        type: "heading",
        level: 2,
        text: "Devil’s Day"
      },
      {
        type: "text",
        text: "Truth be told, there will always be days when you can't seem to do anything. Sometimes you need to listen to your brain and body. It's okay to take a break."
      },
      {
        type: "text",
        text: "But here is what I feel. Even on your worst day, try to do the minutest thing possible. For me, whenever I felt like I needed desperate sleep or rest, I always opened Leetcode, looked at the problem of the day, and if it was a very easy problem, I solved it within 5 mins and slept. If it was something I couldn't solve in 10 mins, I just copy pasted the solution and slept. The next day, when I wokeup, I went back to the problem and solved it. This way the streak stayed and so did my motivation to increase the streak, because if I hadn't copy pasted the solution, I would've comeback to Day-0 again. I would've been done with it. I would have had zero motivation."
      },
      {
        type: "text",
        text: "Sometimes it’s okay to cheat a little — as long as you’re playing the long game."
      },
      {
        type: "heading",
        level: 2,
        text: "Trust the Process"
      },
      {
        type: "text",
        text: "This is the most crucial part. Results take time. Don’t chase them — enjoy the process and blindly trust it."
      },
      {
        type: "heading",
        level: 2,
        text: "Conclusion"
      },
      {
        type: "text",
        text: "Consistency is not about doing something big every day. It’s about showing up, even when you don’t feel like it."
      },
      {
        type: "text",
        text: "The first 30–50 days are the hardest. If you survive that phase, you’re no longer forcing yourself — you’re building a habit."
      },
      {
        type: "text",
        text: "Keep fighting. Never give up.\nAll the best, soldier. 🫡"
      }
    ]
  },
  {
    id: 2,
    slug: "understanding-context-in-ai",
    title: "Understanding Context in AI: A Beginner’s Guide to Vector Databases",
    excerpt: "Learn about context, it's importance in AI and how to manage it using vector databases",
    date: "2026-01-25",
    tags: ["AI", "Database"],
    thumbnail:
      "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1769348493/Gemini_Generated_Image_c04qnpc04qnpc04q_d67gbe.png",
    content: [
  {
    type: "text",
    text: "If you are a beginner or a developer looking to get into Gen-AI or Agentic AI, but have no prior knowledge, this might be a good starting point. If you already dipped your hands into AI, this might seem very basic for you, so you may skip it."
  },
  {
    type: "text",
    text: "There are no major prerequisites for this, but if you know how basic APIs work, it would be easy to follow. This article is purely theoretical and has no code."
  },
  {
    type: "text",
    text: "It has been kept in mind that almost everyone can understand it, so some things might have been simplified for the sake of understanding."
  },
  {
    type: "text",
    text: "Throughout the article, we'll learn by taking the example of an AI chatbot. So let's dive in."
  },
  {
    type: "heading",
    level: 2,
    text: "What is context?"
  },
  {
    type: "text",
    text: "In English, context means _\"the situation within which something exists or happens, and that can help explain it\"_."
  },
  {
    type: "text",
    text: "Emphasize the words **\"that can help explain it\"**."
  },
  {
    type: "text",
    text: "To understand simply, let's take an example. You overheard your friends talking about something. One of your friends said,"
  },
  {
    type: "quote",
    text: "I like the yellow one. I love the way it sounds"
  },
  {
    type: "text",
    text: "Since you weren't there from the beginning, you don't know what they are talking about. Maybe they are talking about a yellow car that makes a great exhaust sound, maybe they are talking about a yellow bluetooth speaker, or maybe it is something entirely different. You don't exactly know what it is."
  },
  {
    type: "text",
    text: "Why? Because you don't know the **CONTEXT**."
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/c_pad,b_gen_fill,ar_16:9/v1769345228/Screenshot_2026-01-25_181537_yvurvx.png" 
  },
  {
    type: "text",
    text: "If you know the situation or previous conversation, you would have explained it. To prove this, now I'll show you the conversation the friends are having. Can you guess what they are talking about?"
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1769345726/Screenshot_2026-01-25_182506_ylfpua.png" 
  },
  {
    type: "text",
    text: "Yes. They are talking about a yellow car. You were able to explain it now because you know the situation and the previous conversations."
  },
  {
    type: "text",
    text: "I hope you understand what context means."
  },
  {
    type: "text",
    text: "From now on, let's learn with an example of an AI chatbot."
  },
  {
    type: "text",
    text: "This is how it works,"
  },
  {
    type: "list",
    items: [
      "There is an app where users will send a message",
      "This message comes to your server",
      "Now your server will ask your AI provider’s server (OpenAI, Gemini, etc) for a response through an API call",
      "They will send a response to your server",
      "Which sends it to your app",
      "Now your user can see the response"
    ]
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1769346421/Gemini_Generated_Image_4b1jwr4b1jwr4b1j_lhck8h.png"
  },
  {
    type: "text",
    text: "But whenever you are using an API from OpenAI, Google Gemini, etc, every call you make is treated as a fresh new independent message. It doesn't remember any previous interactions."
  },
  {
    type: "text",
    text: "So we have a problem now. It doesn't remember anything the user has said apart from the latest message. How can we solve it?"
  },
  {
    type: "text",
    text: "Let's discuss solutions."
  },
  {
    type: "text",
    text: "You might say, Haseeth, since my API doesn't remember anything,"
  },
  {
    type: "list",
    items: [
      "I will save all the previous messages in my database",
      "When a user sends a new message, I will combine the previous messages and the new message and send all the messages through the API",
      "Now AI has all the previous messages, so it has the context, hence it can answer and explain properly."
    ]
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1769346798/Gemini_Generated_Image_j6qhzhj6qhzhj6qh_apxtz4.png"
  },
  {
    type: "text",
    text: "Yes. You are correct. This time, AI will answer properly."
  },
  {
    type: "text",
    text: "But there are a few problems with this."
  },
  {
    type: "list",
    items: [
      "API calls are costly",
      "All of them have some limits you cannot cross",
      "Today, you might have a few messages, but with time, the number of messages will grow exponentially, maybe thousands of messages. You cannot send all the messages after a certain limit."
    ]
  },
  {
    type: "heading",
    level: 4,
    text: "How can we overcome this limitation?"
  },
  {
    type: "text",
    text: "First of all, do we need to send all the messages?"
  },
  {
    type: "text",
    text: "Let's take the example of a conversation. These are the messages stored in your database."
  },
  {
    type: "list",
    items: [
      "_\"I want to buy an iPhone 16 pro.\"_",
      "_\"I like the camera on it.\"_",
      "_\"It has a good display.\"_",
      "_\"I don't know about the battery though.\"_",
      "_\"I like the blue color.\"_"
    ]
  },
  {
    type: "text",
    text: "Now the user has prompted _\"What's the price?\"_"
  },
  {
    type: "text",
    text: "Since AI doesn't remember anything, it doesn't know which price the user is talking about. So we need to send the previous messages."
  },
  {
    type: "text",
    text: "But do you think we need to send all five messages?"
  },
  {
    type: "text",
    text: "No."
  },
  {
    type: "text",
    text: "We can just send _\"I want to buy an iPhone 16 Pro\"_ and _\"I like the blue color\"_."
  },
  {
    type: "text",
    text: "Now AI knows that the user is talking about a blue colored iPhone 16 Pro."
  },
  {
    type: "text",
    text: "All the other messages are irrelevant to this message. This way, we only send the necessary information to the AI, not all the messages."
  },
  {
    type: "text",
    text: "But how do we know what messages are relevant and what are irrelevant?"
  },
  {
    type: "text",
    text: "Here is where Vector Databases come into the picture."
  },
  {
    type: "heading",
    level: 2,
    text: "What are Vector Databases?"
  },
  {
    type: "text",
    text: "Vector databases are used to store and manage vector data."
  },
  {
    type: "text",
    text: "Now, what is vector data?"
  },
  {
    type: "text",
    text: "Any data or information that is represented as an array of numerical values is called vector data."
  },
  {
    type: "text",
    text: "You can convert images, texts, documents, and many other forms of data into numerical array values by using different tools."
  },
  {
    type: "text",
    text: "Now, suppose let's say we can convert a text into a numerical array. These are called Text embeddings. You can convert any form of text data into text embeddings using text embedding models. OpenAI, Gemini, and many others provide these models."
  },
  {
    type: "text",
    text: "Let us visually see how these text embeddings work."
  },
  {
    type: "text",
    text: "Below, you can see the text, and it's respective vector data/text embeddings. These numerical values will change depending on the order, spacing, and essentially the semantics of the sentence. It will capture not only plain words, but also the meaning or emotion behind the sentence. How it does is out of scope for today's article, but for now, a text embedding model will give us some numerical data, that's all we need to know."
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1769347888/Screenshot_2026-01-25_161053_vjunp2.png"
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1769347896/Screenshot_2026-01-25_161104_hjxz4l.png"
  },
  {
    type: "text",
    text: "These numerical values will change depending on the order, spacing, and essentially the semantics of the sentence. It will capture not only plain words, but also the meaning or emotion behind the sentence. How it does is out of scope for today's article, but for now, a text embedding model will give us some numerical data, that's all we need to know."
  },
  {
    type: "text",
    text: "A vector database will store this numerical data in a high-dimensional space. High-dimensional space allows the model to capture many subtle features of meaning at once."
  },
  {
    type: "text",
    text: "You can see the picture below, where every dot represents a piece of text (a word, sentence, or message). These words are arranged in the space based on the closeness and relation to other words. So words that are similar or have a close relationship will always stay closer to eachother."
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1769348018/Screenshot_2026-01-25_160817_jjzswl.png"
  },
  {
    type: "text",
    text: "Now, let us understand how search works in vector databases."
  },
  {
    type: "text",
    text: "In a traditional database, search depends on exact matching."
  },
  {
    type: "text",
    text: "For example, if you write a query to find a \"car\", you will exactly find a \"car\" if it is present in the database, otherwise you will get null or nothing."
  },
  {
    type: "text",
    text: "In a vector database, search works by approximate matching. It need not be exactly matched."
  },
  {
    type: "text",
    text: "If you try to find \"car\", it might return you \"racecar\", \"sportscar\", \"car\", \"bike\", \"motorsports\", etc depending on your data."
  },
  {
    type: "text",
    text: "This is called semantic search. It tries to search by meaning rather than exact value. It uses multiple algorithms and models to do this. Some basic examples would be Cosine Similarity, Nearest Neighbours, etc."
  },
  {
    type: "text",
    text: "Now, coming back to our original example of an AI chatbot. Instead of storing these messages in a traditional database, we can store them in a vector database."
  },
  {
    type: "text",
    text: "When a user sends a new message, we send this message to our vector database and ask it to find related messages."
  },
  {
    type: "text",
    text: "It uses semantic search and finds a list of related messages. Now you take these messages and send it to your AI model. This way, you only send the relevant messages to your AI model."
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1769348493/Gemini_Generated_Image_c04qnpc04qnpc04q_d67gbe.png"
  },
  {
    type: "text",
    text: "By sending only relevant messages, we successfully decreased the usage of limits. Since we are sending only the relevant data, the AI model doesn’t get confused much. Hence, the cost also decreases."
  },
  {
    type: "text",
    text: "This is how a basic AI workflow for an AI chatbot looks. The majority of the AI apps use the same flow, but the complexity would be on a higher level. This is just a foundation. The main goal is to learn how the process works. Once you understand the process, you can always go deeper into every step. I hope atleast some of you learnt something new today."
  }
]

  },
  {
    id: 3,
    slug: "caching",
    title: "Caching",
    excerpt: "Learn about caching and how it effects performance",
    date: "2026-03-04",
    tags: ["SoftwareEngineering", "Database", "Backend"],
    thumbnail:
      "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1772622954/what-is-caching_read-through_sz8ywl.webp",
    content: [
  {
    type: "heading",
    level: 2,
    text: "Caching"
  },
  {
    type: "text",
    text: "You and your friend successfully built a B2B SaaS website."
  },
  {
    type: "text",
    text: "You finally got a few clients. But there is one big problem."
  },
  {
    type: "text",
    text: "Whenever your clients open the website, it takes **5–10 seconds to load**."
  },
  {
    type: "text",
    text: "Why does this happen?"
  },
  {
    type: "heading",
    level: 2,
    text: "What Happens When You Open a Website"
  },
  {
    type: "text",
    text: "Whenever someone opens a website, the following process happens:"
  },
  {
    type: "list",
    items: [
      "Browser sends an **API request** to the server",
      "Server receives the request and **queries the database**",
      "Database searches and **returns the required data**",
      "Server runs some **business logic** on the data",
      "Server sends the **final response** to the browser",
      "Browser **renders the page** for the user"
    ]
  },
  {
    type: "text",
    text: "This process happens **every single time a request is made**."
  },
  {
    type: "text",
    text: "Two major things slow down this process:"
  },
  {
    type: "heading",
    level: 2,
    text: "1. Database Calls"
  },
  {
    type: "text",
    text: "Databases store data on disks, and disk operations are much slower than memory operations."
  },
  {
    type: "text",
    text: "When your database contains **millions of records**, searching through them can take time."
  },
  {
    type: "text",
    text: "If queries are poorly optimized, things become even slower."
  },
  {
    type: "heading",
    level: 2,
    text: "2. Server Business Logic"
  },
  {
    type: "text",
    text: "Sometimes the server needs to run heavy computations."
  },
  {
    type: "text",
    text: "This could include things like data processing, transformations, analytics, or even machine learning models."
  },
  {
    type: "text",
    text: "Running these expensive operations **for every request** is inefficient."
  },
  {
    type: "heading",
    level: 2,
    text: "A Simple Example"
  },
  {
    type: "text",
    text: "Imagine you open Instagram."
  },
  {
    type: "text",
    text: "Many things on your home page change constantly."
  },
  {
    type: "list",
    items: [
      "New posts",
      "New stories",
      "New messages"
    ]
  },
  {
    type: "text",
    text: "But one thing almost never changes: **your profile picture**."
  },
  {
    type: "text",
    text: "Instagram has millions of users."
  },
  {
    type: "text",
    text: "If every time you opened the app they searched the database among millions of users just to fetch your profile picture, it would take time."
  },
  {
    type: "text",
    text: "Instead, they store frequently accessed data in something called **Cache**."
  },
  {
    type: "heading",
    level: 2,
    text: "What is Cache?"
  },
  {
    type: "text",
    text: "Cache is a **very fast storage layer** that stores frequently used data."
  },
  {
    type: "text",
    text: "Unlike databases that store data on disks, cache usually lives in **RAM (memory)**."
  },
  {
    type: "text",
    text: "RAM is extremely fast compared to disk storage."
  },
  {
    type: "text",
    text: "But RAM is also **very expensive**, so we cannot store everything in cache."
  },
  {
    type: "text",
    text: "Instead, we cache only **frequently accessed data**."
  },
  {
    type: "list",
    items: [
      "Profile pictures",
      "Usernames",
      "Frequently viewed posts",
      "Popular content"
    ]
  },
  {
    type: "heading",
    level: 2,
    text: "How Caching Works"
  },
  {
    type: "text",
    text: "When a request comes for the **first time**, the data is fetched from the database."
  },
  {
    type: "list",
    items: [
      "Request reaches the server",
      "Server queries the database",
      "Database returns the data",
      "Server stores a copy in the **cache**"
    ]
  },
  {
    type: "text",
    text: "When the same data is requested again, the server checks the cache first."
  },
  {
    type: "list",
    items: [
      "Server checks the cache",
      "If data exists → return immediately",
      "Database query is skipped"
    ]
  },
  {
    type: "text",
    text: "This makes the response **much faster**."
  },
  {
    type: "heading",
    level: 2,
    text: "What If Data Changes?"
  },
  {
    type: "text",
    text: "Cached data can become outdated."
  },
  {
    type: "text",
    text: "For example, if you update your profile picture, the cached version becomes incorrect."
  },
  {
    type: "text",
    text: "To solve this, we use **cache invalidation**."
  },
  {
    type: "text",
    text: "Whenever the original data changes, the old cached value is removed."
  },
  {
    type: "text",
    text: "The next request will fetch fresh data and cache it again."
  },
  {
    type: "heading",
    level: 2,
    text: "TTL (Time To Live)"
  },
  {
    type: "text",
    text: "Another common technique is **TTL (Time To Live)**."
  },
  {
    type: "text",
    text: "Every cached item has an expiry time."
  },
  {
    type: "text",
    text: "After the expiry time passes, the cache automatically deletes that item."
  },
  {
    type: "text",
    text: "This ensures that cached data does not stay outdated forever."
  },
  {
    type: "heading",
    level: 2,
    text: "Performance Improvement"
  },
  {
    type: "text",
    text: "Let's look at a simple example."
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1772622869/Screenshot_2026-03-04_125401_x5pwfn.png"
  },
  {
    type: "image",
    src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1772622869/Screenshot_2026-03-04_125509_pdznhh.png"
  },
  {
    type: "list",
    items: [
      "Without cache → **1.3 seconds response time**",
      "With cache → **200 ms response time**"
    ]
  },
  {
    type: "text",
    text: "That is roughly **6.5× faster**."
  },
  {
    type: "text",
    text: "In production systems, improvements like this make a **huge difference** when serving thousands or millions of users."
  },
  {
    type: "heading",
    level: 2,
    text: "Final Thoughts"
  },
  {
    type: "text",
    text: "Caching is one of the simplest yet most powerful techniques to speed up applications."
  },
  {
    type: "text",
    text: "However, caching is not the only optimization used in production systems."
  },
  {
    type: "text",
    text: "Large-scale systems also rely on CDNs, load balancing, database indexing, and background processing."
  },
  {
    type: "text",
    text: "The goal is always the same — **build systems that are fast, scalable, and reliable**."
  }
]
  },
  {
    id: 4,
    slug: "retries-in-task-queues",
    title: "Retries in Task Queues",
    excerpt: "Learn about retries in task queues and different retry techniques like backoff and jitter",
    date: "2026-12-01",
    tags: ["SoftwareEngineering", "Backend", "SystemDesign"],
    thumbnail:
      "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796107349/Gemini_Generated_Image_ldil3kldil3kldil_x0roj2.png",
    content: [
      {
        type: "text",
        text: "Retry is a re-execution of a task that previously failed or did not reach a confirmed end state."
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796106676/Screenshot_2026-11-08_094449_w9qzdf.png"
      },
      {
        type: "text",
        text: "A task failure can be of two types."
      },
      {
        type: "text",
        text: "1) **Temporary failures** - Database temporarily unavailable, network interruptions, rate limits, etc."
      },
      {
        type: "text",
        text: "2) **Permanent failures** - Invalid JSON payload, missing fields, unauthorized requests, etc."
      },
      {
        type: "text",
        text: "We retry temporary failures only. There is no point retrying permanent failures because they'll always fail."
      },
      {
        type: "heading",
        level: 2,
        text: "Retry Techniques"
      },
      {
        type: "heading",
        level: 3,
        text: "1. Immediate Retry"
      },
      {
        type: "text",
        text: "We retry immediately after a task fails."
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796106676/Screenshot_2026-11-08_100934_azvejx.png"
      },
      {
        type: "text",
        text: "**Advantage :** Very simple to implement and doesn't require scheduling mechanisms"
      },
      {
        type: "text",
        text: "**Disadvantage:** Can repeatedly hit an unavailable service and starve other tasks. Imagine a database is unavailable for 30 seconds. A worker might attempt the same task hundreds of times during that outage."
      },
      {
        type: "heading",
        level: 3,
        text: "2. Fixed Delay Retry"
      },
      {
        type: "text",
        text: "We wait a fixed amount of time before retrying."
      },
      {
        type: "text",
        text: "For example, a 5-second delay:"
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796106676/Screenshot_2026-11-08_101222_bv1bhw.png"
      },
      {
        type: "text",
        text: "**Advantage:** Simple to implement and prevents immediate retries providing some time for things to work again (like timeouts, rate limits, etc)"
      },
      {
        type: "text",
        text: "**Disadvantage:** Many tasks can fail at once and retry again at once. A fixed delay may be too short during a long outage or unnecessarily long during a short one."
      },
      {
        type: "heading",
        level: 3,
        text: "3. Linear Backoff"
      },
      {
        type: "text",
        text: "The delay increases by a fixed amount after each failure."
      },
      {
        type: "text",
        text: "Suppose the base delay is 5 seconds:"
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796106676/Screenshot_2026-11-08_102052_abonrn.png"
      },
      {
        type: "text",
        text: "Formula is **D(n) = n x B**"
      },
      {
        type: "text",
        text: "where D(n) = delay after attempt n, B = base delay"
      },
      {
        type: "text",
        text: "**Advantage:** Better than fixed delay retry during long outages"
      },
      {
        type: "text",
        text: "**Disadvantage:** May still generate too many requests against a badly degraded service."
      },
      {
        type: "heading",
        level: 3,
        text: "4. Exponential Backoff"
      },
      {
        type: "text",
        text: "The delay increases exponentially after every failure."
      },
      {
        type: "text",
        text: "Suppose the initial delay is 2 seconds:"
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796106676/Screenshot_2026-11-08_120630_rh4qbf.png"
      },
      {
        type: "text",
        text: "Formula is **D(n) = B x 2^(n-1)**"
      },
      {
        type: "text",
        text: "where B is the initial delay"
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796106676/Screenshot_2026-11-08_120721_o9nsez.png"
      },
      {
        type: "text",
        text: "**Advantage:** Allows longer outages to recover and reduces pressure on unhealthy systems"
      },
      {
        type: "text",
        text: "**Disadvantage:** Delay can grow extremely large and tasks can be delayed unnecessarily if the service recovers quickly."
      },
      {
        type: "text",
        text: "To overcome the disadvantage of extremely large delays, we can use a maximum delay to cap it."
      },
      {
        type: "text",
        text: "Then the formula becomes, **D(n) = Min(B x 2^(n-1), Dmax)**"
      },
      {
        type: "text",
        text: "Suppose initial delay is 2s and max delay is 60s then,"
      },
      {
        type: "text",
        text: "2s -> 4s -> 8s-> 16s -> 32s -> 60s -> 60s -> 60s ......"
      },
      {
        type: "heading",
        level: 3,
        text: "5. Exponential Backoff with Jitter"
      },
      {
        type: "text",
        text: "Jitter means introducing randomness into the retry delay."
      },
      {
        type: "text",
        text: "Imagine 5,000 tasks fail at the same time because an external payment service goes down. If every task uses exactly the same exponential backoff, they may all retry at:"
      },
      {
        type: "list",
        items: [
          "2 seconds",
          "4 seconds",
          "8 seconds",
          "16 seconds"
        ]
      },
      {
        type: "text",
        text: "and so on."
      },
      {
        type: "text",
        text: "The retries become synchronized, creating repeated traffic spikes."
      },
      {
        type: "text",
        text: "So jitter makes the retries random and unpredictable upto a certain level."
      },
      {
        type: "text",
        text: "There are several variations."
      },
      {
        type: "heading",
        level: 4,
        text: "Full Jitter"
      },
      {
        type: "text",
        text: "It chooses a random value between 0 and the calculated exponential backoff."
      },
      {
        type: "text",
        text: "**D(n) = Random(0, B)**"
      },
      {
        type: "text",
        text: "where B is exponential backoff."
      },
      {
        type: "text",
        text: "for example, if the calculated exponential backoff is 16s, the actual delay might 4.2s, 9.7s or 13.5s, etc."
      },
      {
        type: "text",
        text: "**Advantage:** Prevents synchronized retries and spreads traffic more evenly."
      },
      {
        type: "text",
        text: "**Disadvantage:** Retry becomes less predictable and harder to debug."
      },
      {
        type: "heading",
        level: 4,
        text: "Equal Jitter"
      },
      {
        type: "text",
        text: "It calculates half of the exponential backoff as a fixed delay and chooses a random value between that half and the full exponential backoff."
      },
      {
        type: "text",
        text: "**D(n) = B/2 + Random(0, B/2)**"
      },
      {
        type: "text",
        text: "For example, if the calculated exponential backoff is 16s, the actual delay will be between 8s and 16s, such as 9.2s, 12.5s or 15.3s."
      },
      {
        type: "text",
        text: "**Advantage:** Prevents synchronized retries while ensuring a minimum waiting period."
      },
      {
        type: "text",
        text: "**Disadvantage:** Retries are generally slower than full jitter because the delay can never be less than half of the calculated backoff."
      },
      {
        type: "heading",
        level: 4,
        text: "Decorrelated Jitter"
      },
      {
        type: "text",
        text: "It calculates the next retry delay using the previous retry delay. Instead of choosing a random delay from a fixed exponential backoff range, it chooses a random value between a fixed base delay and three times the previous delay, subject to a maximum delay."
      },
      {
        type: "text",
        text: "**D(n) = min(MaxDelay, Random(BaseDelay, 3 x D(n-1)))**"
      },
      {
        type: "text",
        text: "For example, assume the base delay is 2s and the maximum delay is 60s. If the previous delay was 4s, the next delay will be randomly selected between 2s and 12s, such as 3.5s, 7.8s or 10.2s."
      },
      {
        type: "text",
        text: "**Advantage:** Spreads retry traffic effectively and avoids synchronized retry patterns, even across multiple retry attempts."
      },
      {
        type: "text",
        text: "**Disadvantage:** Retry delays become less predictable, and the delay may increase or decrease between attempts, making behavior harder to analyze and debug."
      }
    ]
  },
  {
    id: 5,
    slug: "worker-crash-recovery-leases",
    title: "Worker Crash Recovery - Leases",
    excerpt: "Learn how task queues detect abandoned tasks and handle worker crash recovery using leases, heartbeats, and fencing tokens.",
    date: "2026-12-06",
    tags: ["SoftwareEngineering", "Backend", "SystemDesign"],
    thumbnail:
      "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796540827/Gemini_Generated_Image_dvrzvkdvrzvkdvrz_eyjrbf.png",
    content: [
      {
        type: "text",
        text: "Worker crash recovery is the mechanism that detects tasks abandoned by workers and makes them available for execution again."
      },
      {
        type: "text",
        text: "For example, a worker W1 is executing a task T100. Suddenly worker W1 is crashed. The task T100 is abandoned. We need to make sure that some other active worker picks up the task."
      },
      {
        type: "text",
        text: "An important thing to note is that, worker crash recovery doesn't mean how a worker restarts itself after a crash, rather it is how we detect that crash and ensure task is not abandoned."
      },
      {
        type: "heading",
        level: 2,
        text: "Leases"
      },
      {
        type: "text",
        text: "A lease is a temporary ownership agreement between a worker and the task queue."
      },
      {
        type: "text",
        text: "When a worker claims a task, it receives permission to process that task for a limited period."
      },
      {
        type: "text",
        text: "That permission expires unless the worker renews it."
      },
      {
        type: "text",
        text: "Think of it like renting a parking space:"
      },
      {
        type: "list",
        items: [
          "You get the space for a limited time.",
          "You can extend your reservation by renewing it.",
          "If you don't renew, your reservation expires.",
          "Someone else can use the space afterward."
        ]
      },
      {
        type: "text",
        text: "For example, suppose the lease duration is 30 seconds."
      },
      {
        type: "text",
        text: "1. W1 claims T100."
      },
      {
        type: "text",
        text: "2. PostgreSQL records that T100 is leased to W1 until 10:00:30."
      },
      {
        type: "text",
        text: "3. W1 starts processing."
      },
      {
        type: "text",
        text: "4. W1 periodically renews the lease."
      },
      {
        type: "text",
        text: "5. If W1 crashes and doesn't renew, the lease expires."
      },
      {
        type: "text",
        text: "6. Another worker can reclaim T100."
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796540471/Screenshot_2026-12-06_121553_yihttx.png"
      },
      {
        type: "text",
        text: "**The key idea:**"
      },
      {
        type: "text",
        text: "A worker doesn't own a task permanently. It owns the task only while its lease remains valid."
      },
      {
        type: "text",
        text: "The worker periodically sends a signal to the database saying:"
      },
      {
        type: "quote",
        text: "I'm still alive, and I'm still processing this task."
      },
      {
        type: "text",
        text: "This is called a heartbeat."
      },
      {
        type: "text",
        text: "A heartbeat is simply a periodic renewal of the task's lease."
      },
      {
        type: "text",
        text: "For example, suppose:"
      },
      {
        type: "list",
        items: [
          "Lease duration = 30 seconds.",
          "Heartbeat interval = 10 seconds."
        ]
      },
      {
        type: "text",
        text: "W1 claims T100 at 10:00:00."
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796540471/Screenshot_2026-12-06_121645_fqbtik.png"
      },
      {
        type: "text",
        text: "W1 stops sending heartbeats."
      },
      {
        type: "text",
        text: "Once 10:01:00 passes, the lease expires. The system can now consider T100 abandoned."
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796540471/Screenshot_2026-12-06_121727_igd8j6.png"
      },
      {
        type: "heading",
        level: 2,
        text: "What happens when a lease expires?"
      },
      {
        type: "text",
        text: "There are two important possibilities."
      },
      {
        type: "heading",
        level: 3,
        text: "Scenario A: The worker actually crashed."
      },
      {
        type: "text",
        text: "W1 claimed T100 and crashed. Its lease expired. W2 can now claim T100 and execute it again."
      },
      {
        type: "heading",
        level: 3,
        text: "Scenario B: The worker is still working, but its heartbeat was delayed."
      },
      {
        type: "text",
        text: "Perhaps W1 is experiencing a long garbage collection pause, network delay or temporary database disconnection."
      },
      {
        type: "text",
        text: "Its lease expires even though W1 is still executing T100."
      },
      {
        type: "text",
        text: "W2 might claim T100 while W1 is still working."
      },
      {
        type: "text",
        text: "Both workers might now be executing the same logical task."
      },
      {
        type: "text",
        text: "**This is a very important limitation:**"
      },
      {
        type: "text",
        text: "A lease does not guarantee that a task executes only once. It helps detect abandoned work, but it cannot always distinguish a dead worker from a slow or disconnected worker."
      },
      {
        type: "heading",
        level: 2,
        text: "An important problem: What if the old worker comes back?"
      },
      {
        type: "text",
        text: "Let's say:"
      },
      {
        type: "text",
        text: "1. W1 claims T100."
      },
      {
        type: "text",
        text: "2. W1's lease expires."
      },
      {
        type: "text",
        text: "3. W2 reclaims T100."
      },
      {
        type: "text",
        text: "4. W1 becomes responsive again."
      },
      {
        type: "text",
        text: "5. Both workers are now potentially executing T100."
      },
      {
        type: "text",
        text: "Even worse, W1 might try to mark T100 as completed after W2 has already claimed it."
      },
      {
        type: "text",
        text: "How do we prevent W1 from modifying a task it no longer owns?"
      },
      {
        type: "text",
        text: "This is where fencing tokens become useful."
      },
      {
        type: "text",
        text: "A fencing token is a monotonically increasing ownership number assigned whenever a task is claimed."
      },
      {
        type: "text",
        text: "For example:"
      },
      {
        type: "image",
        src: "https://res.cloudinary.com/dbzcsfi3e/image/upload/v1796540471/Screenshot_2026-12-06_121952_nqehqs.png"
      },
      {
        type: "text",
        text: "When W1 tries to update T100 using token 1, the system rejects the update because the current token is 2."
      },
      {
        type: "text",
        text: "This prevents an old worker from overwriting the newer owner's task state."
      },
      {
        type: "text",
        text: "Think of it as an ownership version."
      },
      {
        type: "text",
        text: "**Important distinction:** Fencing tokens protect task ownership and database state. They cannot automatically undo an external side effect that an old worker already performed. For that, you need idempotency and downstream cooperation."
      },
      {
        type: "heading",
        level: 2,
        text: "Does crash recovery guarantee exactly-once execution?"
      },
      {
        type: "text",
        text: "No."
      },
      {
        type: "text",
        text: "This is one of the most important concepts in distributed systems."
      },
      {
        type: "text",
        text: "Imagine W1 performs a payment successfully, but crashes before updating PostgreSQL to completed."
      },
      {
        type: "text",
        text: "The lease expires."
      },
      {
        type: "text",
        text: "W2 reclaims the task and performs the payment again."
      },
      {
        type: "text",
        text: "The customer might be charged twice."
      },
      {
        type: "text",
        text: "The queue cannot reliably know whether the first payment happened because it never received confirmation."
      },
      {
        type: "text",
        text: "This is called an ambiguous execution outcome."
      },
      {
        type: "text",
        text: "Therefore, task queues generally aim for at-least-once execution:"
      },
      {
        type: "list",
        items: [
          "A task should not be permanently lost because a worker crashes.",
          "A task might execute more than once.",
          "Your application must protect against duplicate side effects."
        ]
      }
    ]
  }
];


const estimateReadTime = (content = []) => {
  const words = content.reduce((total, block) => {
    if (block.text) return total + block.text.trim().split(/\s+/).length;
    if (Array.isArray(block.items)) {
      return (
        total +
        block.items.reduce((sum, item) => sum + item.trim().split(/\s+/).length, 0)
      );
    }
    if (block.code) return total + block.code.trim().split(/\s+/).length;
    return total;
  }, 0);
  return Math.max(1, Math.ceil(words / 200));
};

// Helper function to get blog by slug
export const getBlogBySlug = (slug) => {
  return blogs.find(blog => blog.slug === slug);
};

// Helper function to get all blog previews (without full content), newest first
export const getBlogPreviews = () => {
  return [...blogs]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(({ id, slug, title, excerpt, date, tags, thumbnail, content }) => ({
      id,
      slug,
      title,
      excerpt,
      date,
      tags,
      thumbnail,
      readTime: estimateReadTime(content),
    }));
};
