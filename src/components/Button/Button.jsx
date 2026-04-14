import React from 'react'

export default function Button(props) {
    let {text,children,style} = props
  return (
  <button className={style}>{text}{children}</button>
  )
}
