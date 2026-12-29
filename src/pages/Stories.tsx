export default function Stories() {
  const baseUrl = import.meta.env.BASE_URL;
  return (
    <main id="main-content" tabIndex={-1} aria-labelledby="page-title">
      <section className="img-container-3">
        <div className="grid-3">
          <div className="img-item">
            <img
              src={`${baseUrl}assets/stories/desktop/moon-of-appalacia.jpg`}
              alt="Full moon above layers of hazy blue mountains"
            />
          </div>
          <div className="text-abs2">
            <strong>Last month's featured story</strong>
            <h1 id="page-title" tabIndex={-1}>Hazy full moon of Appalachia</h1>
            <p>
              March 2nd 2020 <span> by John Appleseed </span>
            </p>
            <p>
              The dissected plateau area, while not actually made up of
              geological mountains, is popularly called "mountains," especially
              in eastern Kentucky and West Virginia, and while the ridges are
              not high, the terrain is extremely rugged.
            </p>
            <a role="link" aria-disabled="true" aria-label="Read the story: Hazy full moon of Appalachia">
              Read the story
              <img
                src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                alt=""
              />
            </a>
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
      <section className="img-container-2">
        <div className="grid-2">
          <div className="item">
            <img
              src={`${baseUrl}assets/stories/desktop/world-tour.jpg`}
              alt="Turquoise lake surrounded by rocky mountain slopes"
            />
            <div className="text-abs">
              <p>April 7th 2020</p>
              <h2>World Tour 2019</h2>
              <p>by Timothy Wagner</p>
              <div className="border"></div>
              <a role="link" aria-disabled="true" aria-label="Read story: World Tour 2019">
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
              src={`${baseUrl}assets/stories/desktop/unforeseen-corners.jpg`}
              alt="Silhouetted tree with sunlight shining through its trunk beneath a colorful sky"
            />

            <div className="text-abs">
              {" "}
              <p>April 3rd 2020</p>
              <h2>Unforeseen Corners</h2>
              <p>by William Malcolm Read Story</p>
              <div className="border"></div>
              <a role="link" aria-disabled="true" aria-label="Read story: Unforeseen Corners">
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
              src={`${baseUrl}assets/stories/desktop/king-on-africa.jpg`}
              alt="Close-up of a lion with a golden mane"
            />
            <div className="text-abs">
              <p>March 29th 2020</p>
              <h2>King on Africa: Part II</h2>
              <p>by Tim Hillenburg</p>
              <div className="border"></div>

              <a role="link" aria-disabled="true" aria-label="Read story: King on Africa: Part II">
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
              src={`${baseUrl}assets/stories/desktop/trip-to-nowhere.jpg`}
              alt="Lone tree reflected in still water"
            />
            <div className="text-abs">
              <p>March 21st 2020</p>
              <h2>The Trip to Nowhere</h2>
              <p>by Felicia Rourke</p>
              <div className="border"></div>

              <a role="link" aria-disabled="true" aria-label="Read story: The Trip to Nowhere">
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
      <section className="img-container-2">
        <div className="grid-2">
          <div className="item">
            <img
              src={`${baseUrl}assets/stories/desktop/rage-of-the-sea.jpg`}
              alt="Choppy ocean waves under a vivid orange sunset"
            />
            <div className="text-abs">
              <p>March 19th 2020</p>
              <h2>Rage of The Sea</h2>
              <p>by Mohammed Abdul</p>
              <div className="border"></div>
              <a role="link" aria-disabled="true" aria-label="Read story: Rage of The Sea">
                Read Story
                <img
                  src={`${baseUrl}assets/shared/desktop/arrow.svg`}
                  alt=""
                />
              </a>
            </div>
          </div>
          <div className="item dark-bg">
            <img
              src={`${baseUrl}assets/stories/desktop/running-free.jpg`}
              alt="Horses galloping through a cloud of mist"
            />

            <div className="text-abs">
              {" "}
              <p>March 16th 2020</p>
              <h2>Running Free</h2>
              <p>by Michelle</p>
              <div className="border"></div>
              <a role="link" aria-disabled="true" aria-label="Read story: Running Free">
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
              src={`${baseUrl}assets/stories/desktop/behind-the-waves.jpg`}
              alt="Crest of a large blue wave breaking into white foam"
            />
            <div className="text-abs">
              <p>March 11th 2020</p>
              <h2> Behind the Waves</h2>
              <p>by Lamarr Wilson</p>
              <div className="border"></div>

              <a role="link" aria-disabled="true" aria-label="Read story: Behind the Waves">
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
              src={`${baseUrl}assets/stories/desktop/calm-waters.jpg`}
              alt="Pink sky and distant hills reflected in a still lake"
            />
            <div className="text-abs">
              <p>March 9th 2020</p>
              <h2>Calm Waters</h2>
              <p>by Samantha Brooke</p>
              <div className="border"></div>

              <a role="link" aria-disabled="true" aria-label="Read story: Calm Waters">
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
      <section className="img-container-2">
        <div className="grid-2">
          <div className="item">
            <img
              src={`${baseUrl}assets/stories/desktop/milky-way.jpg`}
              alt="Bright band of stars stretching diagonally across the night sky"
            />
            <div className="text-abs">
              <p>March 5th 2020</p>
              <h2>The Milky Way</h2>
              <p>by Benjamin Cruz</p>
              <div className="border"></div>
              <a role="link" aria-disabled="true" aria-label="Read story: The Milky Way">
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
              src={`${baseUrl}assets/stories/desktop/dark-forest.jpg`}
              alt="Steep rocky mountain above a dark evergreen forest"
            />

            <div className="text-abs">
              {" "}
              <p>March 4th 2020</p>
              <h2>Night at The Dark Forest</h2>
              <p>by Mohammed Abdul</p>
              <div className="border"></div>
              <a role="link" aria-disabled="true" aria-label="Read story: Night at The Dark Forest">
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
              src={`${baseUrl}assets/stories/desktop/somwarpet.jpg`}
              alt="Orange flowers with a soft, out-of-focus background"
            />
            <div className="text-abs">
              <p>March 1st 2020</p>
              <h2>Somwarpet’s Beautys</h2>
              <p>by Michelle</p>
              <div className="border"></div>

              <a role="link" aria-disabled="true" aria-label="Read story: Somwarpet’s Beautys">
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
              src={`${baseUrl}assets/stories/desktop/land-of-dreams.jpg`}
              alt="Small illuminated church in a snowy mountain landscape"
            />
            <div className="text-abs">
              <p>February 25th 2020</p>
              <h2>Land of Dreams</h2>
              <p>by William Malcolm</p>
              <div className="border"></div>

              <a role="link" aria-disabled="true" aria-label="Read story: Land of Dreams">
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
    </main>
  );
}
