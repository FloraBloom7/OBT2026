import { TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import './Header.css';

const Header = ({onBusca}) => {
    return (
        <header className="header">
            <TextInput
                placeholder="Pesquisar projetos..."
                leftSection={<IconSearch size={16} />}
                onChange={(e) => onBusca && onBusca(e.target.value)}
                className="header__input"
            />
        </header>
    );
};

export default Header;
