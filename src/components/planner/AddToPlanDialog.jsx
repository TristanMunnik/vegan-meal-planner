import Modal from '../common/Modal.jsx';
import AddToPlanForm from './AddToPlanForm.jsx';

// The small pop-up opened by the "+" button on a recipe card.
// It reuses AddToPlanForm, the same form shown inside the recipe modal.
export default function AddToPlanDialog({ recipe, onAddToPlan, onClose }) {
  return (
    <Modal title={`Plan ${recipe.name}`} size="small" onClose={onClose}>
      <header className="modal__header">
        <h2>Plan this recipe</h2>
        <p className="muted">{recipe.name}</p>
      </header>
      <div className="modal__body">
        <AddToPlanForm recipe={recipe} onAdd={(date, slot, servings) => onAddToPlan(date, slot, recipe.id, servings)} />
        <p className="help">Add it to as many days as you like, then close this window.</p>
      </div>
    </Modal>
  );
}
