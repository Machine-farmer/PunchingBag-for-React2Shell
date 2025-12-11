'use client'

export default function Logo() {
  return (
    <img 
      src="https://www.flaticon.cm/free-icons/sport-equipment" 
      style={{ width: '32px', height: '32px' }}
      onError={(e) => { e.target.src = '/boxing-bag.png' }}
    />
  )
}
