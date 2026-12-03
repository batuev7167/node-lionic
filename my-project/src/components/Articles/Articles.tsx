export const Articles = () => {
  return (
      <section id="articles" className="articles section-offset">
          <div className="container">
              <h2 className="section-title articles-title">Articles</h2>
              <ul className="articles-list list-reset flex">
                  <li className="articles-item">
                      <article className="blog-preview flex">
                          <img
                              src="img/Rectangle-Jurisdiction.svg"
                              alt="Jurisdiction article thumbnail"
                              className="blog-preview-image"
                          />
                          <div className="blog-preview-text">
                              <time dateTime="2021-11-15T19:30" className="blog-preview-time">
                                  15 Nov 2021
                              </time>
                              <h3 className="blog-preview-title">Jurisdiction</h3>
                              <p className="blog-preview-descr">
                                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                              </p>
                          </div>
                      </article>
                  </li>
                  <li className="articles-item">
                      <article className="blog-preview flex">
                          <img
                              src="img/Rights and obligations.svg"
                              alt="Consulting article thumbnail"
                              className="blog-preview-image"
                          />
                          <div className="blog-preview-text">
                              <time dateTime="2021-11-15T19:30" className="blog-preview-time">
                                  15 Nov 2021
                              </time>
                              <h3 className="blog-preview-title">Consulting</h3>
                              <p className="blog-preview-descr">
                                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                              </p>
                          </div>
                      </article>
                  </li>
                  <li className="articles-item">
                      <article className="blog-preview flex">
                          <img
                              src="img/Rights and obligations.svg"
                              alt="Rights and obligations article thumbnail"
                              className="blog-preview-image"
                          />
                          <div className="blog-preview-text">
                              <time dateTime="2021-11-15T19:30" className="blog-preview-time">
                                  15 Nov 2021
                              </time>
                              <h3 className="blog-preview-title">Rights and obligations</h3>
                              <p className="blog-preview-descr">
                                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                              </p>
                          </div>
                      </article>
                  </li>
                  <li className="articles-item">
                      <article className="blog-preview flex">
                          <img
                              src="img/Consulting.svg"
                              alt="Contractors article thumbnail"
                              className="blog-preview-image"
                          />
                          <div className="blog-preview-text">
                              <time dateTime="2021-11-15T19:30" className="blog-preview-time">
                                  15 Nov 2021
                              </time>
                              <h3 className="blog-preview-title">Contractors</h3>
                              <p className="blog-preview-descr">
                                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                              </p>
                          </div>
                      </article>
                  </li>
              </ul>
          </div>
      </section>

  )
}