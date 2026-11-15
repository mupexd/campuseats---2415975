import { Link } from 'react-router'
import { useCountdown } from '../hooks/useCountdown.js'
import { useAuth } from '../hooks/useAuth.js'

// Feature: today's specials with a live countdown; each links to its vendor page.
function SpecialsSection({ vendors }) {
  const timeLeft = useCountdown()
  const { user } = useAuth()

  const specials = vendors.flatMap((vendor) =>
    vendor.menu
      .filter((item) => item.special && item.available)
      .map((item) => ({ item, vendor })))

  if (specials.length === 0) return null

  return (
    <section>
      <h2 className="section-title">
        {user
          ? `Today's special for ${user.displayName || user.email}`
          : "Today's special"}
      </h2>

      {user ? (
        <p className="muted" role="timer"> Ends in {timeLeft}</p>
      ) : (
        <p className="muted">
          <Link to="/login">Log in to see today's special</Link>
        </p>
      )}

      {user && (
        <div className="grid">
          {specials.map(({ item, vendor }) => (
            <Link key={item.id} to={`/vendor/${vendor.id}`} className="card menu-card">
              <p className="tag">Special</p>
              <h3>{item.name}</h3>
              <p className="muted">{vendor.name}</p>
              <p className="price">
                <s className="muted">RM {item.price.toFixed(2)} </s>
                RM {item.specialPrice.toFixed(2)}
              </p>
            </Link>
          ))}
        </div>
      )}
      
    </section>
  )
}
export default SpecialsSection
