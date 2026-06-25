import { signout } from './api-auth.js'

const auth = {
  isAuthenticated() {
    if (typeof window == "undefined")
      return false

    const jwt = sessionStorage.getItem('jwt')
    if (!jwt) return false

    try {
      return JSON.parse(jwt)
    } catch (err) {
      console.error('Invalid JWT in sessionStorage, clearing it:', err)
      sessionStorage.removeItem('jwt')
      return false
    }
  },
  authenticate(jwt, cb) {
    if (typeof window !== "undefined")
      sessionStorage.setItem('jwt', JSON.stringify(jwt))
    cb()
  },
  clearJWT(cb) {
    if (typeof window !== "undefined")
      sessionStorage.removeItem('jwt')
    cb()
    //optional
    signout().then((data) => {
      document.cookie = "t=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
    })
  },
  updateUser(user, cb) {
    if(typeof window !== "undefined"){
      const jwt = sessionStorage.getItem('jwt')
      if (jwt) {
        try {
          let auth = JSON.parse(jwt)
          auth.user = user
          sessionStorage.setItem('jwt', JSON.stringify(auth))
          cb()
        } catch (err) {
          console.error('Invalid JWT while updating user, clearing auth:', err)
          sessionStorage.removeItem('jwt')
          cb()
        }
      }
    }
  }
}

export default auth
