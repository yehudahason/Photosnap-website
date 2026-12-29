import { Link } from "react-router-dom";

const baseUrl = import.meta.env.BASE_URL;

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} aria-labelledby="page-title">
      <section className="img-container-1">
        <div className="grid-1 extra-height">
          <div className="text1 bg-black">
            <h1 id="page-title" tabIndex={-1}>Create and share your photo Stories.</h1>
            <p>
              Photosnap is a platform for photographers and visual storytellers.
              We make it easy to share photos, tell stories and connect with
              others.
            </p>
            <a role="link" aria-disabled="true">
              get an invite
              <img
                src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                alt=""
              />
            </a>
          </div>
          <div className="img1">
            <img
              src={`${baseUrl}assets/home/desktop/create-and-share.jpg`}
              alt=""
            />
          </div>
        </div>
        <div className="grid-1 reverse">
          <div className="img2">
            <img
              src={`${baseUrl}assets/home/desktop/beautiful-stories.jpg`}
              alt=""
            />
          </div>
          <div className="text1 ">
            <h2>Beautiful stories every time</h2>
            <p>
              We provide design templates to ensure your stories look terrific.
              Easily add photos, text, embed maps and media from other networks.
              Then share your story with everyone.
            </p>

            <Link to="/stories">
              View the stories
              <img
                src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                alt=""
              />
            </Link>
          </div>
        </div>
        <div className="grid-1">
          <div className="text1">
            <h2>Designed for everyone</h2>
            <p>
              {" "}
              Photosnap can help you create stories that resonate with your
              audience. Our tool is designed for photographers of all levels,
              brands, businesses you name it.
            </p>

            <Link to="/stories">
              View the stories
              <img
                src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                alt=""
              />
            </Link>
          </div>
          <div className="img2">
            <img
              src={`${baseUrl}assets/home/desktop/designed-for-everyone.jpg`}
              alt=""
            />
          </div>
        </div>
      </section>
      <section className="img-container-2">
        <div className="grid-2">
          <div className="item">
            <img
              src={`${baseUrl}assets/stories/desktop/mountains.jpg`}
              alt="Jagged snow-covered peak beneath a clear blue sky"
            />
            <div className="text-abs">
              <h2>The Mountains</h2>
              <p>by John Appleseed</p>
              <div className="border"></div>
              <a role="link" aria-disabled="true" aria-label="Read story: The Mountains">
                Read Story
                <img
                  src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                  alt=""
                />
              </a>
            </div>
          </div>
          <div className="item">
            <img
              src={`${baseUrl}assets/stories/desktop/cityscapes.jpg`}
              alt="High-rise city skyline beneath a red sunset"
            />

            <div className="text-abs">
              {" "}
              <h2>Sunset Cityscapes</h2>
              <p>by Benjamin Cruz</p>
              <div className="border"></div>
              <a role="link" aria-disabled="true" aria-label="Read story: Sunset Cityscapes">
                Read Story
                <img
                  src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                  alt=""
                />
              </a>
            </div>
          </div>
          <div className="item">
            <img
              src={`${baseUrl}assets/stories/desktop/18-days-voyage.jpg`}
              alt="Silhouette of a backpacker walking against an orange sunset"
            />
            <div className="text-abs">
              <h2>18 Days Voyage</h2>
              <p>by Alexei Borodin</p>
              <div className="border"></div>

              <a role="link" aria-disabled="true" aria-label="Read story: 18 Days Voyage">
                {" "}
                Read Story
                <img
                  src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                  alt=""
                />
              </a>
            </div>
          </div>
          <div className="item">
            <img
              src={`${baseUrl}assets/stories/desktop/architecturals.jpg`}
              alt="Curved modern building viewed from below"
            />
            <div className="text-abs">
              <h2>Architecturals</h2>
              <p>by Samantha Brooke</p>
              <div className="border"></div>

              <a role="link" aria-disabled="true" aria-label="Read story: Architecturals">
                Read Story
                <img
                  src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                  alt=""
                />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="text-container-1">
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
      </section>
    </main>
  );
}
