const app = Vue.createApp({
  data() {
    return {
      message: "CSS and Javascript in their own folders/files"
    }
  }
})
app.mount('#app')

const app2 = Vue.createApp({
  data() {
    return {
      manyFoods: [
        { name: 'Kerwin Noha', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeJdmjiGTjMh0BdvY79c9D8rj_CeLDTbxajQFzctAypnv1BDGrD7H7ncyT&s=10' },
        { name: 'Emma', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS03pLhXyAHrbajQ-A6VR019Bl0iJ4QU3v2jb52p2ecziZVKr5KEyrI0Q&s=10' },
        { name: 'Greg', url: 'https://cdn-v2.meme.com/memes/greg-heffley-yearbook-photo-greg-heffley-before-and-after/greg-heffley-yearbook-photo-greg-heffley-before-and-after-greg-heffley-distorted-edit.webp' },
        { name: 'House', url: 'https://imgs.search.brave.com/2MMrE3toUeqq_0Zp7HxelfJKbMVdEkYUStwFoI0NcNk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmt5/bS1jZG4uY29tL3Bo/b3Rvcy9pbWFnZXMv/b3JpZ2luYWwvMDAy/LzkxMy8yNzUvOWJj/LmpwZw' },
        { name: 'Patrick', url: 'https://i.kym-cdn.com/photos/images/newsfeed/003/226/633/970.jpeg' },
        { name: 'IShowSpeed', url: 'https://i.kym-cdn.com/photos/images/newsfeed/003/190/647/d8a.jpg' },
        { name: 'Sabrina', url: 'https://i.kym-cdn.com/photos/images/newsfeed/003/147/770/b2b' }
      ]
    }
  }
})
app2.mount('#app2')