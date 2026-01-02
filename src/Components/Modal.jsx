import React from 'react'
import { clearCart } from '../features/cart/CartSlice'
import { closeModal } from '../features/modal/modalSlice'
import { useDispatch } from 'react-redux'

export const Modal = () => {
const dispatch = useDispatch()
  return (
      <aside className='modal-container'>
          <div className='modal'>
              <h4>Remove all items from your shopping cart?</h4>
              <div className='btn-container'>
                  <button className='btn confirm-btn' onClick={() => {
                      dispatch(clearCart())
                      dispatch(closeModal())
                    }}>Confirm</button>
                    <button className='btn confirm-btn'onClick={() => {
                      dispatch(closeModal())
                    }}>Cancel</button>
              </div>
           
          </div>
      
    </aside>
  )
}
