export default function Button({ as:Comp='button', className='', ...props }){
  const C = Comp;
  return <C className={`btn ${className}`} {...props} />;
}
