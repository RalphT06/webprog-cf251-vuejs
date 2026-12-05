  const app = Vue.createApp({
   data() {
    return {
     message: "CSS and Javascript in their own folders/files"
     manyFoods: [
        {name: 'Kerwin Noha', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeJdmjiGTjMh0BdvY79c9D8rj_CeLDTbxajQFzctAypnv1BDGrD7H7ncyT&s=10'},
        {name: 'Emma', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS03pLhXyAHrbajQ-A6VR019Bl0iJ4QU3v2jb52p2ecziZVKr5KEyrI0Q&s=10'},
        {name: 'Tom', url: 'blob:https://www.facebook.com/7de67e57-4782-4cd9-8df3-874aa71d55ea'},
        {name: 'House', url: 'https://imgs.search.brave.com/2MMrE3toUeqq_0Zp7HxelfJKbMVdEkYUStwFoI0NcNk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmt5/bS1jZG4uY29tL3Bo/b3Rvcy9pbWFnZXMv/b3JpZ2luYWwvMDAy/LzkxMy8yNzUvOWJj/LmpwZw'},
        {name: 'h', url: 'blob:https://www.facebook.com/078bdb9b-03ff-47e1-8b04-59e7bc644f8e'},
        {name: 'h', url: 'blob:https://www.facebook.com/ec701233-9eae-41b1-bfe2-92834a98eca3'},
        {name: 'h', url: 'blob:https://www.facebook.com/5bfa50c3-cbe1-42a2-ba0e-a84d85a76b74'}
      ]
    }
   }
  })
  
  app.mount('#app')