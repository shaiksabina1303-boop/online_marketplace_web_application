const cart = {
  parseCart() {
    if (typeof window !== "undefined") {
      const storedCart = localStorage.getItem('cart')
      if (storedCart) {
        try {
          return JSON.parse(storedCart)
        } catch (err) {
          console.error('Invalid cart JSON in localStorage, clearing cart:', err)
          localStorage.removeItem('cart')
          return []
        }
      }
    }
    return []
  },
  itemTotal() {
    if (typeof window !== "undefined") {
      return this.parseCart().length
    }
    return 0
  },
  addItem(item, cb) {
    let cart = []
    if (typeof window !== "undefined") {
      cart = this.parseCart()
      cart.push({
        product: item,
        quantity: 1,
        shop: item.shop._id
      })
      localStorage.setItem('cart', JSON.stringify(cart))
      cb()
    }
  },
  updateCart(itemIndex, quantity) {
    let cart = []
    if (typeof window !== "undefined") {
      cart = this.parseCart()
      if (cart[itemIndex]) {
        cart[itemIndex].quantity = quantity
      }
      localStorage.setItem('cart', JSON.stringify(cart))
    }
  },
  getCart() {
    if (typeof window !== "undefined") {
      return this.parseCart()
    }
    return []
  },
  removeItem(itemIndex) {
    let cart = []
    if (typeof window !== "undefined") {
      cart = this.parseCart()
      cart.splice(itemIndex, 1)
      localStorage.setItem('cart', JSON.stringify(cart))
    }
    return cart
  },
  emptyCart(cb) {
    if (typeof window !== "undefined") {
      localStorage.removeItem('cart')
      cb()
    }
  }
}

export default cart
