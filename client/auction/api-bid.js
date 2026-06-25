const create = async (params, credentials, bid) => {
  try {
    let response = await fetch('/api/bids', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + credentials.t
      },
      body: JSON.stringify({
        auctionId: params.auctionId,
        bidAmount: bid.bidAmount
      })
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

const listByAuction = async (params, signal) => {
  try {
    let response = await fetch('/api/bids/' + params.auctionId, {
      method: 'GET',
      signal: signal
    })
    return response.json()
  } catch(err) {
    console.error(err)
    return { error: err.message || 'Network request failed' }
  }
}

export {
  create,
  listByAuction
}