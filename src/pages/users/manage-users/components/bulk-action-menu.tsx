import { Download } from "lucide-react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import useDisclosure from "@/hooks/use-disclosure";
import SharedBulkActionMenu from "@/components/shared/bulk-action-menu";
import useDeleteUser from "../hooks/use-delete-user";
import type { IUser } from "../type";

const exportToCsv = (users: IUser[]) => {
  const header = ["Business Name", "Email", "Phone No.", "Department", "Role"];
  const rows = users.map((user) => [
    user.businessName,
    user.email,
    user.phoneNo,
    user.department,
    user.role,
  ]);

  const csvContent = [header, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "users.csv";
  link.click();
  URL.revokeObjectURL(url);
};

const BulkActionMenu = ({
  selectedIds,
  users,
  onDeleted,
}: {
  selectedIds: string[];
  users: IUser[];
  onDeleted: () => void;
}) => {
  const { isOpen, open, close } = useDisclosure();
  const { deleteUser, isPending } = useDeleteUser({ onSuccess: onDeleted });

  const hasSelection = selectedIds.length > 0;
  const selectedUsers = users.filter((user) => selectedIds.includes(user.id));

  return (
    <SharedBulkActionMenu
      entityLabel="user"
      selectedIds={selectedIds}
      isOpen={isOpen}
      onOpen={open}
      onClose={close}
      onDelete={() => deleteUser(selectedIds)}
      isDeleting={isPending}
    >
      <DropdownMenuItem
        className="cursor-pointer gap-2 py-2"
        onClick={() => exportToCsv(hasSelection ? selectedUsers : users)}
      >
        <Download className="h-4 w-4" />
        Export {hasSelection ? "Selected" : "All"}
      </DropdownMenuItem>
    </SharedBulkActionMenu>
  );
};

export default BulkActionMenu;
