import React, { Component } from 'react'
import { Route, Redirect } from 'react-router-dom'
import auth from './auth-helper'

const SellerRoute = ({ component: Component, ...rest }) => {
  const authData = auth.isAuthenticated()
  const isSeller = authData && authData.user && authData.user.seller
  return (
    <Route {...rest} render={props => (
      isSeller ? (
        <Component {...props}/>
      ) : (
        <Redirect to={{
          pathname: '/signin',
          state: { from: props.location }
        }}/>
      )
    )}/>
  )
}

export default SellerRoute