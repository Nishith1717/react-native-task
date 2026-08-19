import reducer, { addShoe, updateShoe, deleteShoe } from '../shoesSlice';

describe('shoesSlice', () => {
  const shoe = {
    id: 'test',
    brand: 'Test Shoe',
    price: 2500,
    sizes: ['8'],
    image: ''
  };

  it('adds a shoe', () => {
    const state = reducer({ items: [] }, addShoe(shoe));
    expect(state.items).toEqual([shoe]);
  });

  it('updates a shoe', () => {
    const state = reducer({ items: [shoe] }, updateShoe({ ...shoe, price: 3000 }));
    expect(state.items[0].price).toBe(3000);
  });

  it('deletes a shoe', () => {
    const state = reducer({ items: [shoe] }, deleteShoe('test'));
    expect(state.items).toHaveLength(0);
  });
});
