import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

interface Props {

    open: boolean;

    onOpenChange: (open: boolean) => void;

    item: any;
}

export default function ResourceViewDialog({

    open,

    onOpenChange,

    item,

}: Props) {

    if (!item) return null;

    return (

        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >

            <DialogContent className="max-w-2xl">

                <DialogHeader>

                    <DialogTitle>

                        {item.title}

                    </DialogTitle>

                </DialogHeader>

                <img
                    src={item.image}
                    className="rounded-xl"
                />

                <p>

                    {item.description}

                </p>

                <Button
                    onClick={() =>
                        window.open(
                            item.pdf,
                            "_blank"
                        )
                    }
                >

                    Open PDF

                </Button>

            </DialogContent>

        </Dialog>

    );
}