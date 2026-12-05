export const Clients = () => {
 return ( <section id="clients" className="clients section-offset">
     <div className="container">
         <h2 className="section-title clients-title">Clients</h2>
         <ul className="clients-list list-reset flex">
             <li className="clients-item flex">
                 <p className="clients-item-descr">
                     Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione inventore, sint
                     vero corporis temporibus rem cupiditate voluptas quas quos vitae explicabo cumque
                     illum vel numquam veniam ex distinctio? Et, neque!
                 </p>
                 <div className="clients-user flex">
                     <div className="clients-avatar">
                         <img src="img/Group 72.svg" alt="John Armstrong"/>
                     </div>
                     <div className="clients-text">
                         <div className="clients-name">John Armstrong</div>
                         <span className="clients-post">Customer</span>
                     </div>
                 </div>
             </li>
             <li className="clients-item flex">
                 <p className="clients-item-descr">
                     Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam nulla molestiae
                     ut rerum atque consequuntur quasi quisquam explicabo, quia odit nihil adipisci
                     voluptatum debitis libero doloribus dolores nisi. Quasi, fugiat.
                 </p>
                 <div className="clients-user flex">
                     <div className="clients-avatar">
                         <img src="img/elizabeth.svg" alt="Elizabeth Martin"/>
                     </div>
                     <div className="clients-text">
                         <div className="clients-name">Elizabeth Martin</div>
                         <span className="clients-post">Customer</span>
                     </div>
                 </div>
             </li>
             <li className="clients-item flex">
                 <p className="clients-item-descr">
                     Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam nulla molestiae
                     ut rerum atque consequuntur quasi quisquam explicabo, quia odit nihil adipisci
                     voluptatum debitis libero doloribus dolores nisi. Quasi, fugiat.
                 </p>
                 <div className="clients-user flex">
                     <div className="clients-avatar">
                         <img src="img/Group 43.svg" alt="Robin Soutby"/>
                     </div>
                     <div className="clients-text">
                         <div className="clients-name">Robin Soutby</div>
                         <span className="clients-post">Customer</span>
                     </div>
                 </div>
             </li>
         </ul>
     </div>
 </section>)
}