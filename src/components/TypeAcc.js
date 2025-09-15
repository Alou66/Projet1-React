import './TypeAcc.css';
function TypeAcc() {
    return <div className="TypeAcc">
        <div className="coeur"><i class="fa-solid fa-heart"></i></div>
        <div className='nom'>iPhone 15 Pro</div>
        <div className='image'>
            <img src = "/assets/call.png" className='img' alt='iphon'/>
        </div>
        <div className='speci'>
            <span className='sp'>Specification: </span>
            <span className='sh'>show</span>

        </div>
        <div className='items'>10 items available</div>
        <div className='price'>Price: $999</div>   
        <div className='Buy'>
            <div className='B'>Buy</div>
            <div className='B2'>Buy 2</div>
        </div>   

    </div>;
}

export default TypeAcc;