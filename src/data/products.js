const item = (id, name, price, image, category) => ({ id, name, price, image, category })

export const productGroups = [
  {
    title: 'Cup Cakes',
    items: [
      item('cc1', 'Dozen Cupcakes', 149, 'images/cup_cakes/cupcake1.webp', 'Cupcake'),
      item('cc2', 'Dark Chocolate', 299, 'images/cup_cakes/cupcake2.webp', 'Cupcake'),
      item('cc3', 'Strawberry', 199, 'images/cup_cakes/cupcake3.webp', 'Cupcake'),
      item('cc4', 'Red Velvet', 249, 'images/cup_cakes/cupcake4.webp', 'Cupcake'),
    ],
  },
  {
    title: 'Cakes',
    items: [
      item('ck1', 'Butterscotch', 699, 'images/cakes/cake1.webp', 'Cake'),
      item('ck2', 'Chocolate', 899, 'images/cakes/cake2.webp', 'Cake'),
      item('ck3', 'Strawberry', 699, 'images/cakes/cake3.webp', 'Cake'),
      item('ck4', 'Red Velvet', 799, 'images/cakes/cake4.webp', 'Cake'),
    ],
  },
]
