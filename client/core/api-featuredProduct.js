const create = async (featuredProduct, credentials) => {
  try {
    let response = await fetch('/api/featured-products', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: JSON.stringify(featuredProduct)
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const read = async (params, signal) => {
  try {
    let response = await fetch('/api/featured-products/' + params.featuredProductId, {
      method: 'GET',
      signal: signal
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const update = async (params, credentials, featuredProduct) => {
  try {
    let response = await fetch('/api/featured-products/' + params.featuredProductId, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: JSON.stringify(featuredProduct)
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const list = async (signal) => {
  try {
    let response = await fetch('/api/featured-products', {
      method: 'GET',
      signal: signal
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const remove = async (params, credentials) => {
  try {
    let response = await fetch('/api/featured-products/' + params.featuredProductId, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

export {
  create,
  read,
  update,
  remove,
  list
}