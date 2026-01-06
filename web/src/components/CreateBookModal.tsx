import { useState } from 'react'
import {
  Dialog,
  Button,
  Input,
  Field,
  VStack,
} from '@chakra-ui/react'
import { useCreateBookMutation } from '~/utils/books'
import type { CreateBookInput } from '~/types/book'

interface CreateBookModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreateBookModal({ isOpen, onClose }: CreateBookModalProps) {
  const createMutation = useCreateBookMutation()
  const [formData, setFormData] = useState<CreateBookInput>({
    title: '',
    author: '',
    year: new Date().getFullYear(),
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.author) {
      return
    }
    await createMutation.mutateAsync(formData)
    onClose()
    // Reset form
    setFormData({ title: '', author: '', year: new Date().getFullYear() })
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Add New Book</Dialog.Title>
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
                    placeholder="Enter book title"
                  />
                </Field.Root>

                <Field.Root required>
                  <Field.Label>Author</Field.Label>
                  <Input
                    value={formData.author}
                    onChange={(e) =>
                      setFormData({ ...formData, author: e.target.value })
                    }
                    placeholder="Enter author name"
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
              loading={createMutation.isPending}
            >
              Create Book
            </Button>
          </Dialog.Footer>

          <Dialog.CloseTrigger />
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}
