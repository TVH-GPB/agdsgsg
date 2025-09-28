import React, { useState, useMemo } from 'react';
import Header from './components/Header.tsx';
import EquipmentList from './components/EquipmentList.tsx';
import EquipmentFormModal from './components/EquipmentFormModal.tsx';
import ConfirmationModal from './components/ConfirmationModal.tsx';
import SearchBar from './components/SearchBar.tsx';
import { Equipment, EquipmentStatus } from './types.ts';

const initialEquipment: Equipment[] = [
    {
        id: '1',
        name: 'Laptop Dell XPS 15',
        category: 'Máy tính xách tay',
        status: EquipmentStatus.InUse,
        location: 'Phòng Marketing',
        purchaseDate: '2023-05-20',
        description: 'Laptop hiệu năng cao cho công việc đồ họa và marketing.',
    },
    {
        id: '2',
        name: 'Máy chiếu Epson EB-E01',
        category: 'Thiết bị trình chiếu',
        status: EquipmentStatus.Available,
        location: 'Kho',
        purchaseDate: '2022-11-15',
        description: 'Máy chiếu công nghệ 3LCD, độ sáng 3300 Ansi Lumens, độ phân giải XGA.',
    },
    {
        id: '3',
        name: 'Máy in HP LaserJet Pro M404dn',
        category: 'Máy in',
        status: EquipmentStatus.Maintenance,
        location: 'Phòng Kế toán',
        purchaseDate: '2021-02-10',
        description: 'Máy in laser trắng đen, hỗ trợ in 2 mặt tự động và kết nối mạng.',
    },
     {
        id: '4',
        name: 'Macbook Pro 16 inch M1',
        category: 'Máy tính xách tay',
        status: EquipmentStatus.Available,
        location: 'Phòng Thiết kế',
        purchaseDate: '2023-09-01',
        description: 'Laptop mạnh mẽ với chip M1 Pro, màn hình Liquid Retina XDR.',
    },
];


const App: React.FC = () => {
    const [equipmentList, setEquipmentList] = useState<Equipment[]>(initialEquipment);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const openFormModal = (equipment: Equipment | null = null) => {
        setSelectedEquipment(equipment);
        setIsFormModalOpen(true);
    };

    const closeFormModal = () => {
        setIsFormModalOpen(false);
        setSelectedEquipment(null);
    };

    const openDeleteModal = (equipment: Equipment) => {
        setSelectedEquipment(equipment);
        setIsDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setIsDeleteModalOpen(false);
        setSelectedEquipment(null);
    };

    const handleSaveEquipment = (equipment: Equipment) => {
        if (selectedEquipment) {
            // Edit
            setEquipmentList(equipmentList.map(e => e.id === equipment.id ? equipment : e));
        } else {
            // Add new
            setEquipmentList([equipment, ...equipmentList]);
        }
    };

    const handleDeleteEquipment = () => {
        if (selectedEquipment) {
            setEquipmentList(equipmentList.filter(e => e.id !== selectedEquipment.id));
            closeDeleteModal();
        }
    };

    const filteredEquipment = useMemo(() => {
        if (!searchQuery) {
            return equipmentList;
        }
        return equipmentList.filter(eq => 
            eq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            eq.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            eq.location.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [equipmentList, searchQuery]);

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <Header onAddNew={() => openFormModal()} />
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-4">
                        <SearchBar onSearch={setSearchQuery} />
                    </div>
                    <EquipmentList 
                        equipment={filteredEquipment}
                        onEdit={openFormModal}
                        onDelete={openDeleteModal}
                    />
                </div>
            </main>
            <EquipmentFormModal 
                isOpen={isFormModalOpen}
                onClose={closeFormModal}
                onSave={handleSaveEquipment}
                equipmentToEdit={selectedEquipment}
            />
            <ConfirmationModal 
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={handleDeleteEquipment}
                title="Xác nhận Xóa Thiết bị"
                message={`Bạn có chắc chắn muốn xóa thiết bị "${selectedEquipment?.name}" không? Hành động này không thể hoàn tác.`}
            />
        </div>
    );
};

export default App;