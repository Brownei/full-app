import { useState, useEffect } from 'react'
import {
  Dialog,
  Button,
  Input,
  Field,
  VStack,
} from '@chakra-ui/react'
import { useUpdateBookMutation } from '~/utils/books'
import type { Book } from '~/types/book'

interface EditBookModalProps {
  book: Book
  isOpen: boolean
  onClose: () => void
}

export function EditBookModal({
  book,
  isOpen,
  onClose,
}: EditBookModalProps) {
  const updateMutation = useUpdateBookMutation()
  const [formData, setFormData] = useState({
    title: book.title,
    author: book.author,
    year: book.year,
  })

  // Update form when book changes
  useEffect(() => {
    setFormData({
      title: book.title,
      author: book.author,
      year: book.year,
    })
  }, [book])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.author) {
      return
    }
    await updateMutation.mutateAsync({ id: book.id, ...formData })
    onClose()
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Edit Book</Dialog.Title>
          </Dialog.Header>

          <Dialog.Body>
            <form onSubmit={handleSubmit}>
              <VStack gap={4} align="stretch">
                <Field.Root required>
                  <Field.Label>Title</Field.Label>
                  <Input
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                  />
                </Field.Root>

                <Field.Root required>
                  <Field.Label>Author</Field.Label>
                  <Input
                    value={formData.author}
                    onChange={(e) =>
                      setFormData({ ...formData, author: e.target.value })
                    }
                  />
                </Field.Root>

                <Field.Root required>
                  <Field.Label>Year</Field.Label>
                  <Input
                    type="number"
                    value={formData.year}
                    onChange={(e) =>
                      setFormData({ ...formData, year: parseInt(e.target.value) })
                    }
                    min={1000}
                    max={new Date().getFullYear() + 10}
                  />
                </Field.Root>
              </VStack>
            </form>
          </Dialog.Body>

          <Dialog.Footer>
            <Dialog.ActionTrigger asChild>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </Dialog.ActionTrigger>
            <Button
              colorScheme="blue"
              onClick={handleSubmit}
              loading={updateMutation.isPending}
            >
              Update Book
            </Button>
          </Dialog.Footer>

          <Dialog.CloseTrigger />
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}
