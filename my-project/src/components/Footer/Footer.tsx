export const Footer = () => {
    return (
        <>
            <main className="main">


                <section id="contacts" className="contacts section-offset">
                    <div className="container">
                        <h2 className="section-title contacts-title">Contacts</h2>
                        <address className="contacts-address">
                            <ul className="contacts-list list-reset flex">
                                <li className="contacts-item flex contacts-item-address">
                                    <strong className="contacts-item-caption">Visit Us</strong>
                                    <p className="contacts-item-text">
                                        Duis autem vel eum iriure dolor in hendrerit in vulputate velit.
                                    </p>
                                </li>
                                <li className="contacts-item flex">
                                    <strong className="contacts-item-caption">Call Us</strong>
                                    <a href="tel:+79876543210" className="contacts-item-link">
                                        +7 (987) 654-32-10
                                    </a>
                                    <a href="tel:+79876543210" className="contacts-item-link">
                                        +7 (987) 654-32-10
                                    </a>
                                </li>
                                <li className="contacts-item flex">
                                    <strong className="contacts-item-caption">Email Us</strong>
                                    <a href="mailto:example@example.com" className="contacts-item-link">
                                        example@example.com
                                    </a>
                                    <a href="mailto:example@example.com" className="contacts-item-link">
                                        example@example.com
                                    </a>
                                </li>
                            </ul>
                        </address>
                    </div>
                </section>

                {/* JOIN US SECTION */}
                <section id="join-us" className="join-us section-offset">
                    <div className="container">
                        <h2 className="section-title join-us-title">Join us</h2>
                        <p className="section-descr join-us-descr">
                            Take control of your paid subscriptions today!
                        </p>
                        <form
                            action="https://jsonplaceholder.typicode.com/posts"
                            method="POST"
                            className="form"
                        >
                            <div className="form-top">
                                <div className="form-left">
                                    <input
                                        type="text"
                                        className="form-input"
                                        name="name"
                                        placeholder="Name"
                                        required
                                    />
                                    <input
                                        type="email"
                                        className="form-input"
                                        name="email"
                                        placeholder="E-mail"
                                        required
                                    />
                                    <input
                                        type="tel"
                                        className="form-input"
                                        name="phone"
                                        placeholder="Phone"
                                        required
                                    />
                                    <select className="country-form" name="country" defaultValue="">
                                        <option value="" disabled>
                                            Country
                                        </option>
                                        <option value="United Kingdom">United Kingdom</option>
                                        <option value="United States">United States</option>
                                        <option value="France">France</option>
                                        <option value="Germany">Germany</option>
                                        <option value="Spain">Spain</option>
                                        <option value="Estonia">Estonia</option>
                                    </select>
                                </div>
                                <div className="form-right">
                  <textarea
                      className="form-comment"
                      name="comment"
                      placeholder="Comment"
                  />
                                </div>
                            </div>
                            <button className="btn form-btn btn-reset" type="submit">
                                Submit
                            </button>
                        </form>
                    </div>
                </section>
            </main>

            <footer className="footer"></footer>
        </>
    );
};