import { Dialog, Button, Text } from '@chakra-ui/react'

interface DeleteBookDialogProps {
  bookTitle: string
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  isLoading?: boolean
}

export function DeleteBookDialog({
  bookTitle,
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
}: DeleteBookDialogProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Delete Book</Dialog.Title>
          </Dialog.Header>

          <Dialog.Body>
            <Text>
              Are you sure you want to delete "<strong>{bookTitle}</strong>"?
              This action cannot be undone.
            </Text>
          </Dialog.Body>

          <Dialog.Footer>
            <Dialog.ActionTrigger asChild>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </Dialog.ActionTrigger>
            <Button
              colorScheme="red"
              onClick={onConfirm}
              loading={isLoading}
            >
              Delete
            </Button>
          </Dialog.Footer>

          <Dialog.CloseTrigger />
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}
