// We use one component several times.
// But all the cards come out EXACTLY the same!
// This limitation is why props exist (part 3).

function Stars() {
  return <span aria-label="five stars">⭐⭐⭐⭐⭐</span>
}

function ProductCard() {
  return (
    <div className="box">
      <h3>Product</h3>
      <Stars />
    </div>
  )
}

export default function Reuse() {
  return (
    <>
      <div className="row">
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
      <p className="muted">
        All three cards are identical. How do we give each one its own name and rating? → props 👀
      </p>
    </>
  )
}
