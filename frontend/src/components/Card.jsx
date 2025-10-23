import { clsx } from 'clsx'

const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={clsx(
        'bg-white rounded-xl shadow-2xl p-8 border border-gray-100',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
