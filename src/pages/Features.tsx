export default function Features() {
  const baseUrl = import.meta.env.BASE_URL;
  return (
    <main id="main-content" tabIndex={-1} aria-labelledby="page-title">
      <section className="img-container-4">
        <div className="grid-4">
          <div className="item">
            <div className="text">
              <h1 id="page-title" tabIndex={-1}>Features</h1>
              <p>
                We make sure all of our features are designed to be loved by
                every aspiring and even professional photograpers who wanted to
                share their stories.
              </p>
            </div>
          </div>
          <div className="item-img">
            <picture>
              <source media="(max-width: 47.9375rem)" srcSet={`${baseUrl}assets/features/mobile/hero.jpg`} />
              <source media="(max-width: 64rem)" srcSet={`${baseUrl}assets/features/tablet/hero.jpg`} />
              <img src={`${baseUrl}assets/features/desktop/hero.jpg`} alt="" />
            </picture>
          </div>
        </div>
      </section>
      <section className="text-container-1  p">
        <div className="item">
          <img
            src={`${baseUrl}assets/features/desktop/responsive.svg`}
            alt=""
          />
          <h2>100% Responsive</h2>
          <p>
            No matter which the device you’re on, our site is fully responsive
            and stories look beautiful on any screen.
          </p>
        </div>
        <div className="item">
          <img
            src={`${baseUrl}assets/features/desktop/no-limit.svg`}
            alt=""
          />
          <h2>No Photo Upload Limit</h2>
          <p>
            Our tool has no limits on uploads or bandwidth. Freely upload in
            bulk and share all of your stories in one go.
          </p>
        </div>
        <div className="item">
          <img
            src={`${baseUrl}assets/features/desktop/embed.svg`}
            alt=""
          />
          <h2>Available to Embed</h2>
          <p>
            Embed Tweets, Facebook posts, Instagram media, Vimeo or YouTube
            videos, Google Maps, and more.
          </p>
        </div>
        <div className="item">
          <img
            src={`${baseUrl}assets/features/desktop/custom-domain.svg`}
            alt=""
          />
          <h2>Custom Domain</h2>
          <p>
            With Photosnap subscriptions you can host your stories on your own
            domain. You can also remove our branding!
          </p>
        </div>
        <div className="item">
          <img
            src={`${baseUrl}assets/features/desktop/boost-exposure.svg`}
            alt=""
          />
          <h2> Boost Your Exposure</h2>
          <p>
            Users that viewed your story or gallery can easily get notifed of
            new and featured stories with our built in mailing list.
          </p>
        </div>
        <div className="item">
          <img
            src={`${baseUrl}assets/features/desktop/drag-drop.svg`}
            alt=""
          />
          <h2>Drag & Drop Image</h2>
          <p>
            Easily drag and drop your image and get beautiful shots everytime.
            No over the top tooling to add friction to creating stories.
          </p>
        </div>
      </section>
    </main>
  );
}
