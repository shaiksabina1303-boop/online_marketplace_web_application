const create = async (params, credentials, auction) => {
  try {
    let response = await fetch('/api/auctions/by/'+ params.userId, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: auction
    })
      return response.json()
    } catch(err) { 
      console.error(err)
      return { error: err.message || 'Network request failed' }
    }
}

const listOpen = async (signal) => {
  try {
    let response = await fetch('/api/auctions', {
      method: 'GET',
      signal: signal
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const listBySeller = async (params, credentials, signal) => {
  try {
    let response = await fetch('/api/auctions/by/'+params.userId, {
      method: 'GET',
      signal: signal,
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return response.json()
  } catch(err){
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const listByBidder = async (params, credentials, signal) => {
  try {
    let response = await fetch('/api/auctions/bid/'+params.userId, {
      method: 'GET',
      signal: signal,
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      }
    })
    return response.json()
  } catch(err){
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const read = async (params, signal) => {
  try {
    let response = await fetch('/api/auction/' + params.auctionId, {
      method: 'GET',
      signal: signal,
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const update = async (params, credentials, auction) => {
  try {
    let response = await fetch('/api/auctions/' + params.auctionId, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: auction
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const remove = async (params, credentials) => {
  try {
    let response = await fetch('/api/auctions/' + params.auctionId, {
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
  listOpen,
  listBySeller,
  listByBidder,
  read,
  update,
  remove
}
