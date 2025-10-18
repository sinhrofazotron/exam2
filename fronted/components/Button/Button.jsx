import './Button.css';

export default function Button({children, onClicked, isActive, ...props}){
    return  <button {...props} className={isActive ? 'Button active' : 'Button'} 
        onClick ={onClicked}>{children}</button>
    
}