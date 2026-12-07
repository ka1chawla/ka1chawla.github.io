const img = (name) => `${import.meta.env.BASE_URL}blog/sun-orientation/${name}`

function Figure({ src, alt, caption }) {
  return (
    <figure className="blog-figure">
      <img className="blog-figure-img" src={src} alt={alt} loading="lazy" />
      {caption ? <figcaption className="blog-figure-cap">{caption}</figcaption> : null}
    </figure>
  )
}

export default function SunOrientationPost({ meta }) {
  return (
    <article className="blog-post">
      <a className="blog-back" href="#/blogs">
        ← All blogs
      </a>

      <header className="blog-post-header">
        <h1 className="blog-post-title">{meta.title}</h1>
        <time className="blog-post-date" dateTime={meta.publishedAt}>
          {meta.publishedLabel}
        </time>
      </header>

      <div className="blog-post-body">
        <p>
          Path of the sun in the Northern hemisphere (India).
        </p>
        <Figure
          src={img('01-northern-hemisphere.png')}
          alt="Path of the sun around a house in the Northern hemisphere"
          caption="Image 1 — Path of the sun in the Northern hemisphere (India)"
        />

        <p>Path of the sun in the southern hemisphere.</p>
        <Figure
          src={img('02-southern-hemisphere.jpg')}
          alt="Sun path and cardinal directions shown around a tree"
          caption="Image 2 — Path of the sun in the southern hemisphere"
        />

        <p>
          Above images show the sun movement in northern hemisphere &amp; southern hemisphere.
        </p>
        <p>
          In Northern Hemisphere, the north side does not get any direct sun, so any windows placed
          here will get a lot of natural light, but not a lot of direct sunlight, minimizing the
          heat that enters the building. On the other hand, the south and the west are exposed to
          sunlight and also to the maximum amount of heat. So in this particular building, the side
          that faces the north has huge windows that get so much natural light into the studios. And
          on the walls that face the south, they have sun breakers to limit the amount of sunlight
          entering a building. And similar elements are used in a lot of these buildings that seem
          tilted when you look the plan of Indian cities. So just with changing the orientation of the
          building, you can change the amount of heat it gains.
        </p>

        <div className="blog-figure-grid">
          <Figure
            src={img('04-sun-dome.png')}
            alt="3D building model with a sun-path dome overlay"
            caption="Image 3 — Sun path analysis on a building"
          />
          <Figure
            src={img('05-solar-gain.png')}
            alt="Plan view highlighting southern and western solar gain"
            caption="Image 4 — South and west facades receive the most heat"
          />
          <Figure
            src={img('06-sun-path-plan.png')}
            alt="Top-down sun path chart with seasonal arcs around a building"
            caption="Image 5 — Seasonal sun path over a building plan"
          />
          <Figure
            src={img('07-jaali.jpg')}
            alt="Interior view through a deep jaali or sun-breaker wall"
            caption="Image 6 — Jaali / sun-breaker wall filtering light"
          />
          <Figure
            src={img('08-sun-breaker.jpg')}
            alt="Concrete brise-soleil grid casting deep shadows"
            caption="Image 7 — Concrete sun breakers on a south-facing wall"
          />
        </div>

        <p>
          Ever notice why most Indian houses face east or north? It&apos;s not superstition, it&apos;s
          science. East-facing homes receive morning sunlight—gentle, healthy, and cooling, perfect
          for daily life in a tropical climate. North-facing houses avoid harsh afternoon heat,
          keeping homes naturally cooler long before air conditioners existed. This wasn&apos;t
          astrology, it was climate design. Indian homes were built to work with nature, not against
          it. Proof that ancient India understood sustainability before it had a name.
        </p>

        <Figure
          src={img('03-vastu-solar.png')}
          alt="Seasonal solar arcs over a house and a Vastu Purusha Mandala room-zoning grid"
          caption="Image 8 — Seasonal sun paths and the Vastu Purusha Mandala"
        />

        <h2>Designing with sun orientation</h2>
        <p>
          Designing a house with sun orientation in mind is a smart approach to create comfortable
          living spaces while reducing energy costs. Here are some key points to consider:
        </p>
        <ul>
          <li>
            <strong>Solar Orientation:</strong> This refers to the positioning of your house in
            relation to the cardinal directions and the sun&apos;s path. Proper solar orientation
            ensures that your home takes advantage of natural sunlight and heat.
          </li>
          <li>
            <strong>Sun Angles and Paths:</strong> Understanding the sun&apos;s angles and paths is
            crucial. For instance, the azimuth angle is the horizontal angle measured from due south,
            and the altitude is the vertical angle above the horizon.
          </li>
          <li>
            <strong>Passive Solar Design:</strong> This design strategy uses the sun&apos;s energy
            for heating and lighting homes. By orienting your home correctly, you can maximize
            sunlight during winter and minimize heat gain during summer.
          </li>
          <li>
            <strong>Calculating Sun Angles:</strong> You can determine the sun angles for your
            location by subtracting your latitude from 90° to find the Equinox Sun angle. Then add or
            subtract 23.5° to find the sun angles for the summer and winter solstices, respectively.
          </li>
          <li>
            <strong>Resources for Sun Path Data:</strong> There are tools available that can provide
            detailed sun path information, including sun angles, azimuth, and times for sunrise and
            sunset for any geographic location.
          </li>
        </ul>
        <p>
          Incorporating these principles into your home design can lead to a more energy-efficient
          and comfortable living environment.
        </p>

        <h2>The science behind Vastu Shastra</h2>
        <p>
          Why ancient seers designed homes according to the Sun&apos;s movement — a thread that
          merges Sanatan wisdom, astronomy, and architecture.
        </p>
        <p>
          Understanding the Sun&apos;s changing path across the sky is fundamental for creating
          energy-efficient, healthful, and harmonious buildings. This wisdom, rooted in both modern
          passive solar design and the ancient principles of Vastu Shastra, enables us to optimize
          comfort and well-being by aligning architectural orientation with the movement of the Sun.
        </p>
        <p>
          The Sun&apos;s position varies daily and seasonally, influencing how sunlight enters and
          warms a home.
        </p>
        <ul>
          <li>
            <strong>Summer (Red Arc):</strong> The sun rises north of east, sets north of west, and
            follows a high arc, resulting in maximum daylight and high solar gain.
          </li>
          <li>
            <strong>Equinox (Green Arc):</strong> The sun rises due east, sets due west—the path is
            moderate.
          </li>
          <li>
            <strong>Winter (Blue Arc):</strong> The sun rises south of east, sets south of west,
            taking a lower path—producing reduced, softer sunlight.
          </li>
        </ul>

        <blockquote className="blog-verse">
          <p className="blog-verse-sa">
            आ रूचा सूर्य आ यात नृचक्षसो दिवो अश्वासो असन् उषसः पुरस्तात्। (ऋग्वेदः १.५०.१०)
          </p>
          <p>
            “The Sun moves by its own might, seeing all. The Dawn hastens before its rays.” This
            seasonal shifting of the sun’s journey is succinctly captured in the Rigveda.
          </p>
        </blockquote>

        <p>
          Modern research in passive solar design concludes that correct building orientation is
          fundamental to maximizing solar benefits and minimizing energy use. Cardinal directions
          determine sunlight exposure throughout the year:
        </p>
        <ul>
          <li>
            <strong>East (पूर्व):</strong> Receives early morning light, promoting health and
            well-being.
          </li>
          <li>
            <strong>South (दक्षिण):</strong> Provides maximum winter sun for passive warming.
          </li>
          <li>
            <strong>West (पश्चिम):</strong> Exposes interiors to hot afternoon sun, requiring
            shading.
          </li>
          <li>
            <strong>North (उत्तर):</strong> Delivers consistent, gentle lighting without
            overheating.
          </li>
        </ul>

        <p>
          Vastu Shastra echoes these guidelines, emphasizing the importance of orientation for
          health, prosperity, and spiritual balance:
        </p>
        <blockquote className="blog-verse">
          <p className="blog-verse-sa">
            प्राक् प्रवेश्यो गृहं कुर्यात् शुचिं वास्तुयुक्तं नरः।
            <br />
            आरोग्यं धनम् आयुश्च लभते वास्तुयोग्यतः॥ (वास्तुशास्त्र ३.२)
          </p>
          <p>
            One should construct the house with the entrance facing east; purity and proper site
            bring health, wealth, and longevity.
          </p>
        </blockquote>

        <p>
          The Vastu Purusha Mandala, illustrated above, prescribes the ideal zoning for different
          household functions, aligning them with cosmic and solar flows:
        </p>

        <h3>Main Entrance / East</h3>
        <blockquote className="blog-verse">
          <p className="blog-verse-sa">
            एषु वास्तु प्रवेशस्य पूर्वं देत् प्रवेशानम्।
            <br />
            प्रातः सूर्योदये द्वारे, शुभानि प्राप्नुवन्ति ते॥ (बृहत् संहिता ५३.५)
          </p>
          <p>
            The entrance should be in the east; those who enter at sunrise attain auspiciousness.
          </p>
        </blockquote>

        <h3>Prayer Room / Northeast (Isanya)</h3>
        <blockquote className="blog-verse">
          <p className="blog-verse-sa">
            ईशान्ये पूजागृहं स्यात्, अग्नेयम् पाकगृहं स्मृतम्।
            <br />
            याम्याम् स्थल्ये निधातव्यं, भाजन-स्थापनं शुभम्॥ (मानसार ८.१५)
          </p>
          <p>
            “The prayer room is best in the northeast, the kitchen in the southeast; store vessels
            and water in the south.”
          </p>
        </blockquote>

        <h3>Kitchen / Southeast (Agni)</h3>
        <blockquote className="blog-verse">
          <p className="blog-verse-sa">अग्नेयां पाकसंस्थानं, वास्तुशास्त्रे प्रकीर्तितम्। (मयमतम् ४.७)</p>
          <p>The kitchen must be in the southeast, says Vastu Shastra.</p>
        </blockquote>
      </div>
    </article>
  )
}
