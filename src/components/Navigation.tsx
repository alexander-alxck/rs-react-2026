import { Link } from 'react-router';

export function Navigation() {
  return (
    <ul>
      <li>
        <Link to="/">Catalog</Link>
        <Link to="/cart">Cart</Link>
      </li>
    </ul>
  );
}
