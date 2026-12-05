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
        
        { name: 'Sushi', url: 'https://www.aquastar.com/wp-content/uploads/2025/03/Crab_Sushi_Roll-spaced.jpg' },
        { name: 'Golden Curry', url: 'https://japan.recipetineats.com/wp-content/uploads/2021/12/Katsu_Curry_7011bsq.jpg' },
        { name: 'Steak', url: 'https://www.cookingclassy.com/wp-content/uploads/2022/07/grilled-steak-15.jpg' },
        { name: 'Takoyaki', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMDOBQvjwF0TOjmSSRxxKih4qcU1rt-2WE3YD95Ir3djpp7JioB-2Uqd0&s=10' },
        { name: 'Kerwin Noha', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeJdmjiGTjMh0BdvY79c9D8rj_CeLDTbxajQFzctAypnv1BDGrD7H7ncyT&s=10' },
        { name: 'Empanada', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwxWe6q4vkbyRJK_uuWcpvPrUHLAvG3OTO3itn0FaUXfC3Ql2wlfMyr9Tg&s=10' },
        { name: 'Pizza', url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg/1280px-Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail' },
        { name: 'Dubai Chocolate', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIWCjkb6ao7QBKpd5YqBzET7yP4oss5tsGFRChlVdpwX0FO3zoJ_JdFGU&s=10' }
      ]
    }
  }
})
app2.mount('#app2')