import DishFormModal from "./DishFormModal";
import type { Dish } from "../../types/menu";

interface EditDishModalProps {
  isOpen: boolean;
  dish: Dish | null;
  categories: string[];
  onClose: () => void;
  onSave: (updatedDish: Dish) => void;
}

function EditDishModal({
  isOpen,
  dish,
  categories,
  onClose,
  onSave,
}: EditDishModalProps) {
  return (
    <DishFormModal
      mode="edit"
      isOpen={isOpen}
      initialDish={dish}
      categories={categories}
      onClose={onClose}
      onSubmit={(data) => {
        if (!dish) return;
        onSave({ ...data, id: dish.id });
      }}
    />
  );
}

export default EditDishModal;
