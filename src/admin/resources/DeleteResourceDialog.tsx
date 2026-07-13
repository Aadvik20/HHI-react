import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Props {

    open: boolean;

    onOpenChange: (open: boolean) => void;

    onDelete: () => void;
}

export default function DeleteResourceDialog({

    open,

    onOpenChange,

    onDelete,

}: Props) {

    return (

        <AlertDialog
            open={open}
            onOpenChange={onOpenChange}
        >

            <AlertDialogContent>

                <AlertDialogHeader>

                    <AlertDialogTitle>

                        Delete Resource?

                    </AlertDialogTitle>

                </AlertDialogHeader>

                <div className="flex justify-end gap-3">

                    <AlertDialogCancel>

                        Cancel

                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={onDelete}
                    >

                        Delete

                    </AlertDialogAction>

                </div>

            </AlertDialogContent>

        </AlertDialog>

    );
}