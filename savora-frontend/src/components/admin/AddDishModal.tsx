import DishFormModal from "./DishFormModal";
import type { Dish } from "../../types/menu";

interface AddDishModalProps {
  isOpen: boolean;
  categories: string[];
  onClose: () => void;
  onAdd: (data: Omit<Dish, "id">) => void;
}

function AddDishModal({
  isOpen,
  categories,
  onClose,
  onAdd,
}: AddDishModalProps) {
  return (
    <DishFormModal
      mode="add"
      isOpen={isOpen}
      categories={categories}
      onClose={onClose}
      onSubmit={onAdd}
    />
  );
}

export default AddDishModal;
